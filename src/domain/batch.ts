import { checkCin } from './cin'
import { checkLlpin } from './llpin'
import type { Issue, Result, BatchRow } from './types'

const indianYear = new Intl.DateTimeFormat('en-IN', {
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})

export type Batch = ReturnType<typeof validateBatch>

export const limits = { characters: 2_000_000, rows: 10_000 } as const

function yearInIndia() {
  return Number(indianYear.format(new Date()))
}

function classify(id: string, year: number, issues: Issue[]) {
  function fail(code: Issue['code'], message: string) {
    issues.push({ field: 'identifier', severity: 'error', code, message })
    return null
  }
  if (!id) return fail('empty', 'Enter a CIN or LLPIN.')
  if (/^F(?:\d{5}|-\d{4})$/.test(id))
    return fail(
      'unsupported',
      'This looks like a foreign identifier. Check it through MCA master data.',
    )
  // A damaged CIN can mimic an LLPIN prefix while its remaining fields still align.
  if (id.length === 21) return checkCin(id, year, issues)
  if (/^[A-Z]{3}-/.test(id)) return checkLlpin(id, issues)
  if (id.length >= 16 || /^[LU]\d{5}[A-Z]{2}/.test(id))
    return checkCin(id, year, issues)
  if (id.includes('-') || /^[A-Z]{3}\d/.test(id) || id.length === 8)
    return checkLlpin(id, issues)
  return fail(
    'ambiguous',
    'Use a 21-character CIN such as L17110MH1973PLC019786 or an 8-character LLPIN such as AAA-1234.',
  )
}

export function validateIdentifier(
  raw: string,
  currentYear = yearInIndia(),
): Result {
  // Uppercase ASCII only. Unicode case folding can turn a lookalike into a valid letter.
  const trimmed = raw.trim()
  const normalized = /[a-z]/.test(trimmed)
    ? trimmed.replace(/[a-z]+/g, (letters) => letters.toUpperCase())
    : trimmed
  const issues: Issue[] = []
  const details = classify(normalized, currentYear, issues)
  const base = { raw, normalized, issues }
  if (details && 'parts' in details)
    return { ...base, valid: false, details: null, diagnosis: details }
  return details
    ? { ...base, valid: true, details }
    : { ...base, valid: false, details: null }
}

export function validateBatch(input: string, currentYear = yearInIndia()) {
  if (input.length > limits.characters) {
    throw new RangeError(
      `Split the input into batches of at most ${limits.characters} characters. No rows were checked.`,
    )
  }
  const rows: BatchRow[] = []
  const firstLine = new Map<string, number>()
  let valid = 0
  let duplicates = 0
  let line = 0
  // Iterate lazily so a paste of only line breaks cannot allocate millions of array entries.
  for (const [, raw] of input.matchAll(/([^\r\n]*)(?:\r\n|[\r\n]|$)/g)) {
    line++
    if (!raw?.trim()) continue
    if (rows.length === limits.rows)
      throw new RangeError(
        `Split the input into batches of at most ${limits.rows.toLocaleString('en-US')} nonblank rows. No results were returned.`,
      )
    const result = validateIdentifier(raw, currentYear)
    const duplicateOf = firstLine.get(result.normalized) ?? null
    if (duplicateOf === null) firstLine.set(result.normalized, line)
    else duplicates++
    if (result.valid) valid++
    rows.push({ ...result, line, duplicateOf })
  }
  return {
    rows,
    total: rows.length,
    valid,
    invalid: rows.length - valid,
    duplicates,
  }
}
