import { limits, validateRecords } from './batch'
import type { Batch } from './batch'

export const csvLimits = {
  bytes: 5 * 1024 * 1024,
  columns: 100,
  cellCharacters: 20_000,
} as const

export type CsvSource = {
  record: number
  column: number
  columnName: string
}

export type CsvTable = {
  records: string[][]
  recordNumbers: number[]
  delimiter: ',' | ';' | '\t'
  blankRecords: number
  inconsistentRecords: number
}

export type ColumnEvidence = {
  index: number
  name: string
  nonEmpty: number
  blank: number
  cin: number
  llpin: number
  malformed: number
  unrelated: number
  score: number
  strength: 'strong' | 'possible' | 'weak'
  family: 'CIN' | 'LLPIN' | 'mixed' | null
}

export type Detection = {
  columns: ColumnEvidence[]
  selected: number | null
  ambiguous: boolean
  complementary: [number, number] | null
  explanation: string
}

const cin = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/i
const llpin = /^[A-Z]{3}-\d{4}$/i
const cinLike = /^[LU].{20}$/i
const llpinLike = /^[A-Z]{3}[- ]?\d{4}$/i

function delimiterFor(text: string): CsvTable['delimiter'] {
  const counts = new Map<CsvTable['delimiter'], number>([
    [',', 0],
    [';', 0],
    ['\t', 0],
  ])
  let quoted = false
  for (let index = 0; index < text.length; index++) {
    const char = text[index]
    if (char === '"') {
      if (quoted && text[index + 1] === '"') index++
      else quoted = !quoted
    } else if (!quoted && (char === ',' || char === ';' || char === '\t')) {
      counts.set(char, (counts.get(char) ?? 0) + 1)
    } else if (!quoted && (char === '\n' || char === '\r')) break
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ','
}

export function parseCsv(text: string): CsvTable {
  const source = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  const delimiter = delimiterFor(source)
  const records: string[][] = []
  const recordNumbers: number[] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  let closedQuote = false
  let blankRecords = 0
  let inconsistentRecords = 0
  let expectedColumns: number | null = null
  let logicalRecord = 0

  function finishField() {
    if (field.length > csvLimits.cellCharacters)
      throw new RangeError('A CSV cell exceeds the 20,000 character limit.')
    row.push(field)
    field = ''
    closedQuote = false
    if (row.length > csvLimits.columns)
      throw new RangeError('A CSV file can contain at most 100 columns.')
  }

  function finishRecord() {
    finishField()
    logicalRecord++
    if (row.every((cell) => !cell.trim())) blankRecords++
    else {
      if (expectedColumns === null) expectedColumns = row.length
      else if (row.length !== expectedColumns) inconsistentRecords++
      records.push(row)
      recordNumbers.push(logicalRecord)
      if (records.length > limits.rows + 1)
        throw new RangeError(
          `Your file contains more than ${limits.rows.toLocaleString('en-US')} data records.`,
        )
    }
    row = []
  }

  for (let index = 0; index < source.length; index++) {
    const char = source[index]!
    if (quoted) {
      if (char === '"') {
        if (source[index + 1] === '"') {
          field += '"'
          index++
        } else {
          quoted = false
          closedQuote = true
        }
      } else field += char
      continue
    }
    if (char === delimiter) {
      finishField()
    } else if (char === '\n' || char === '\r') {
      finishRecord()
      if (char === '\r' && source[index + 1] === '\n') index++
    } else if (char === '"') {
      if (field.length || closedQuote)
        throw new SyntaxError('A quote appears in an unquoted CSV field.')
      quoted = true
    } else {
      if (closedQuote && !/\s/.test(char))
        throw new SyntaxError('Unexpected text follows a closing CSV quote.')
      if (!closedQuote) field += char
    }
  }
  if (quoted) throw new SyntaxError('A quoted CSV field is not closed.')
  if (field.length || row.length || closedQuote) finishRecord()
  return {
    records,
    recordNumbers,
    delimiter,
    blankRecords,
    inconsistentRecords,
  }
}

function normalizedHeader(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '')
}

function headerWeight(value: string): {
  points: number
  family: ColumnEvidence['family']
} {
  const header = normalizedHeader(value)
  const hasCin =
    /cin|corporateidentificationnumber|corporateidentitynumber/.test(header)
  const hasLlpin = /llpin|limitedliabilitypartnershipidentificationnumber/.test(
    header,
  )
  if (hasCin && hasLlpin) return { points: 35, family: 'mixed' }
  if (hasCin) return { points: 35, family: 'CIN' }
  if (hasLlpin) return { points: 35, family: 'LLPIN' }
  if (
    /^(id|companyid|registrationid|registrationnumber|companyregistrationnumber|entityid|identificationnumber|businessid)$/.test(
      header,
    )
  )
    return { points: 12, family: null }
  return { points: 0, family: null }
}

function valueKind(value: string) {
  const candidate = value.trim()
  if (cin.test(candidate)) return 'cin' as const
  if (llpin.test(candidate)) return 'llpin' as const
  if (cinLike.test(candidate) || llpinLike.test(candidate))
    return 'malformed' as const
  return 'unrelated' as const
}

export function detectIdentifierColumns(
  rows: string[][],
  headers: string[] | null,
): Detection {
  const width = Math.max(
    headers?.length ?? 0,
    ...rows.map((row) => row.length),
    0,
  )
  const columns = Array.from({ length: width }, (_, index) => {
    const name =
      headers?.[index]?.trim() || `Column ${String.fromCharCode(65 + index)}`
    const values = rows.map((row) => row[index] ?? '')
    const nonEmptyValues = values.filter((value) => value.trim())
    const counts = { cin: 0, llpin: 0, malformed: 0, unrelated: 0 }
    for (const value of nonEmptyValues) counts[valueKind(value)]++
    const exact = counts.cin + counts.llpin
    const ratio = nonEmptyValues.length ? exact / nonEmptyValues.length : 0
    const header = headerWeight(name)
    const score = Math.round(
      header.points +
        ratio * 60 +
        Math.min(exact, 3) * 10 +
        (counts.malformed ? Math.min(counts.malformed, 2) * 4 : 0),
    )
    const strength: ColumnEvidence['strength'] =
      exact >= 2 && ratio >= 0.6 && score >= 60
        ? 'strong'
        : (exact > 0 || counts.malformed > 0) && score >= 35
          ? 'possible'
          : 'weak'
    const family =
      counts.cin && counts.llpin
        ? 'mixed'
        : counts.cin
          ? 'CIN'
          : counts.llpin
            ? 'LLPIN'
            : header.family
    return {
      index,
      name,
      nonEmpty: nonEmptyValues.length,
      blank: values.length - nonEmptyValues.length,
      cin: counts.cin,
      llpin: counts.llpin,
      malformed: counts.malformed,
      unrelated: counts.unrelated,
      score,
      strength,
      family,
    }
  })
  const strong = columns.filter((column) => column.strength === 'strong')
  const sorted = [...strong].sort((left, right) => right.score - left.score)
  const closeTie = sorted.length > 1 && sorted[0]!.score - sorted[1]!.score < 12
  const previousCurrent =
    columns.filter(
      (column) =>
        /previous|current|old|new/.test(normalizedHeader(column.name)) &&
        (column.cin > 0 || column.llpin > 0),
    ).length > 1
  const cinColumn =
    strong.find((column) => column.family === 'CIN') ??
    columns.find(
      (column) =>
        column.family === 'CIN' && column.cin > 0 && column.score >= 85,
    )
  const llpinColumn =
    strong.find((column) => column.family === 'LLPIN') ??
    columns.find(
      (column) =>
        column.family === 'LLPIN' && column.llpin > 0 && column.score >= 85,
    )
  const complementary =
    cinColumn && llpinColumn && cinColumn.index !== llpinColumn.index
      ? ([cinColumn.index, llpinColumn.index] as [number, number])
      : null
  if (complementary)
    return {
      columns,
      selected: null,
      ambiguous: true,
      complementary,
      explanation:
        'Separate CIN and LLPIN columns were found. Confirm one or both to import.',
    }
  if (closeTie || previousCurrent)
    return {
      columns,
      selected: null,
      ambiguous: true,
      complementary: null,
      explanation:
        'Multiple possible ID columns were found. Choose the column you want to check.',
    }
  if (sorted[0])
    return {
      columns,
      selected: sorted[0].index,
      ambiguous: false,
      complementary: null,
      explanation: `${sorted[0].name} has consistent identifier-shaped values.`,
    }
  return {
    columns,
    selected: null,
    ambiguous: false,
    complementary: null,
    explanation:
      'We could not confidently identify the ID column. Select it manually.',
  }
}

export function extractCsvBatch(
  records: string[][],
  headers: string[],
  selectedColumns: number[],
  headerPresent: boolean,
  recordNumbers?: number[],
): Batch {
  const data = headerPresent ? records.slice(1) : records
  const rows: Array<{ raw: string; line: number; source: CsvSource }> = []
  for (let index = 0; index < data.length; index++) {
    const record = data[index]!
    const sourceRecord =
      recordNumbers?.[index + Number(headerPresent)] ??
      index + Number(headerPresent) + 1
    const values = selectedColumns.map((column) => record[column] ?? '')
    const hasValue = values.some((value) => value.trim())
    const chosen = hasValue
      ? selectedColumns.filter((column) => (record[column] ?? '').trim())
      : selectedColumns.slice(0, 1)
    for (const column of chosen) {
      rows.push({
        raw: record[column] ?? '',
        line: sourceRecord,
        source: {
          record: sourceRecord,
          column,
          columnName:
            headers[column] ?? `Column ${String.fromCharCode(65 + column)}`,
        },
      })
    }
  }
  return validateRecords(rows)
}

export function detectHeaderRow(records: string[][]) {
  const first = records[0]
  if (!first?.length) return { suggested: false, confident: false }
  const normalized = first.map(normalizedHeader)
  const hasRecognized = normalized.some(
    (value) => headerWeight(value).points > 0,
  )
  const firstHasIdentifier = first.some((value) => {
    const kind = valueKind(value)
    return kind === 'cin' || kind === 'llpin' || kind === 'malformed'
  })
  if (firstHasIdentifier) return { suggested: false, confident: true }
  if (hasRecognized) return { suggested: true, confident: true }
  if (first.length === 1 && !hasRecognized)
    return { suggested: false, confident: true }
  const later = records.slice(1, 6)
  const laterHasIdentifier = later.some((row) =>
    row.some((value) => {
      const kind = valueKind(value)
      return kind === 'cin' || kind === 'llpin'
    }),
  )
  const looksLikeLabels = first.every(
    (value) => /[a-z]/i.test(value) && !/\d/.test(value),
  )
  return laterHasIdentifier && looksLikeLabels
    ? { suggested: true, confident: false }
    : { suggested: false, confident: false }
}

export function csvRecordLimit() {
  return limits.rows
}
