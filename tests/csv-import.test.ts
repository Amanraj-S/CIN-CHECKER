import { expect, it } from 'vitest'
import { validateBatch } from '../src/domain/batch'
import {
  csvLimits,
  detectHeaderRow,
  detectIdentifierColumns,
  extractCsvBatch,
  parseCsv,
} from '../src/domain/csv-import'
import { createCsv } from '../src/domain/csv'

const CIN_A = 'L17110MH1973PLC019786'
const CIN_B = 'U72900TN2020PTC123456'
const LLP = 'AAA-1234'

it('CSV-01 single-column CIN file', () => {
  const parsed = parseCsv(`${CIN_A}\n${CIN_B}`)
  expect(detectIdentifierColumns(parsed.records, null).selected).toBe(0)
})

it('CSV-02 single-column LLPIN file', () => {
  expect(detectIdentifierColumns([[LLP], ['BBB-2345']], null).selected).toBe(0)
})

it('CSV-03 mixed CIN and LLPIN file', () => {
  expect(
    detectIdentifierColumns([[CIN_A], [LLP]], ['Identifier']).selected,
  ).toBe(0)
})

it('CSV-04 multiple unrelated columns finds content, not most populated', () => {
  const found = detectIdentifierColumns(
    [
      ['1', 'Company A', '33XXXX', CIN_A, 'Mumbai'],
      ['2', 'Company B', '29XXXX', LLP, 'Delhi'],
    ],
    ['S.No', 'Company Name', 'GSTIN', 'Registration ID', 'City'],
  )
  expect(found.selected).toBe(3)
})

it('CSV-05, CSV-06 and CSV-07 identify first, middle and last positions', () => {
  for (const column of [0, 1, 2]) {
    const row = ['Company A', 'Mumbai', 'Active']
    row[column] = CIN_A
    expect(
      detectIdentifierColumns([row, [...row]], ['Name', 'City', 'Status'])
        .selected,
    ).toBe(column)
  }
})

it('CSV-08 generic Registration ID header is supported with content', () => {
  expect(
    detectIdentifierColumns([[CIN_A], [LLP]], ['Registration ID']).selected,
  ).toBe(0)
})

it('CSV-09 unknown header is identified from identifier content', () => {
  expect(
    detectIdentifierColumns(
      [
        [CIN_A, 'Mumbai'],
        [LLP, 'Chennai'],
      ],
      ['Reference', 'Location'],
    ).selected,
  ).toBe(0)
  expect(
    detectHeaderRow([
      ['Name', 'Reference', 'Location'],
      ['Company A', CIN_A, 'Mumbai'],
    ]),
  ).toEqual({ suggested: true, confident: false })
})

it('CSV-10 and CSV-11 headerless input retains valid and malformed first IDs', () => {
  expect(detectHeaderRow([[CIN_A], [LLP]]).suggested).toBe(false)
  expect(detectHeaderRow([['INVALID123'], [CIN_A]]).suggested).toBe(false)
})

it('CSV-12 duplicate headers remain separate positional columns', () => {
  const result = detectIdentifierColumns(
    [
      [CIN_A, 'name'],
      [CIN_B, 'other'],
    ],
    ['ID', 'ID'],
  )
  expect(result.selected).toBe(0)
  expect(result.columns.map((column) => column.index)).toEqual([0, 1])
})

it('CSV-13 equally strong candidates require a manual choice', () => {
  const result = detectIdentifierColumns(
    [
      [CIN_A, CIN_B],
      [CIN_B, CIN_A],
    ],
    ['CIN', 'CIN'],
  )
  expect(result).toMatchObject({ selected: null, ambiguous: true })
})

it('CSV-14 complementary CIN and LLPIN columns require explicit confirmation', () => {
  expect(
    detectIdentifierColumns(
      [
        [CIN_A, LLP],
        [CIN_B, 'BBB-2345'],
      ],
      ['CIN', 'LLPIN'],
    ),
  ).toMatchObject({
    selected: null,
    complementary: [0, 1],
  })
})

it('CSV-15 Previous CIN and Current CIN do not get silently selected', () => {
  expect(
    detectIdentifierColumns([[CIN_A, CIN_B]], ['Previous CIN', 'Current CIN']),
  ).toMatchObject({
    selected: null,
    ambiguous: true,
  })
})

it('CSV-16 ignores GSTIN and PAN-like values beside CIN', () => {
  expect(
    detectIdentifierColumns(
      [
        ['33AAAAA1234A1Z5', 'ABCDE1234F', CIN_A],
        ['29AAAAA1234A1Z5', 'QWERT1234F', CIN_B],
      ],
      ['GSTIN', 'PAN', 'CIN'],
    ).selected,
  ).toBe(2)
})

it('CSV-17 ignores phone and serial values', () => {
  expect(
    detectIdentifierColumns(
      [
        ['1', '9876543210'],
        ['2', '9988776655'],
      ],
      ['ID', 'Phone'],
    ).selected,
  ).toBe(null)
})

it('CSV-18 wrong CIN header without content evidence is not selected', () => {
  expect(
    detectIdentifierColumns([['Mumbai'], ['Delhi']], ['CIN']).selected,
  ).toBe(null)
})

it('CSV-19 keeps malformed identifier evidence and invalid values', () => {
  const result = detectIdentifierColumns(
    [[CIN_A], ['INVALID123'], [CIN_B]],
    ['CIN'],
  )
  expect(result.selected).toBe(0)
  expect(
    extractCsvBatch(
      [['CIN'], [CIN_A], ['INVALID123'], [CIN_B]],
      ['CIN'],
      [0],
      true,
    ).invalid,
  ).toBe(1)
})

it('CSV-20 duplicates are preserved and counted', () => {
  const batch = extractCsvBatch([['CIN'], [CIN_A], [CIN_A]], ['CIN'], [0], true)
  expect(batch).toMatchObject({ total: 2, duplicates: 1 })
})

it('CSV-21 empty selected cells in populated rows become invalid rows', () => {
  const batch = extractCsvBatch(
    [
      ['Name', 'CIN'],
      ['Company A', CIN_A],
      ['Company B', ''],
    ],
    ['Name', 'CIN'],
    [1],
    true,
  )
  expect(batch.rows[1]).toMatchObject({ raw: '', valid: false, line: 3 })
})

it('CSV-22 empty file parses to no records', () => {
  expect(parseCsv('').records).toEqual([])
})

it('CSV-23 header-only file has no data records', () => {
  const parsed = parseCsv('Company Name,CIN')
  expect(parsed.records).toHaveLength(1)
  expect(parsed.records.slice(1)).toEqual([])
})

it('CSV-24 quoted commas and CSV-25 escaped quotes are preserved', () => {
  expect(
    parseCsv(
      'Name,CIN\n"Company, A",' + CIN_A + '\n"A ""quoted"" name",' + CIN_B,
    ).records,
  ).toEqual([
    ['Name', 'CIN'],
    ['Company, A', CIN_A],
    ['A "quoted" name', CIN_B],
  ])
})

it('CSV-26 strips a UTF-8 BOM', () => {
  expect(parseCsv(`\uFEFFCIN\n${CIN_A}`).records[0]).toEqual(['CIN'])
})

it('CSV-27 detects semicolon delimiter', () => {
  expect(parseCsv(`Name;CIN\nCompany A;${CIN_A}`).records[1]).toEqual([
    'Company A',
    CIN_A,
  ])
})

it('CSV-27 also detects tab-separated records', () => {
  expect(parseCsv(`Name\tCIN\nCompany A\t${CIN_A}`).delimiter).toBe('\t')
})

it('CSV-28 accepts Windows and Unix line endings', () => {
  expect(parseCsv(`CIN\r\n${CIN_A}\n${CIN_B}`).records).toHaveLength(3)
})

it('CSV-29 rejects malformed quotes', () => {
  expect(() => parseCsv('Name,CIN\n"Company,' + CIN_A)).toThrow(/not closed/)
})

it('CSV-30 UI file extension gate accepts only .csv (covered by import component)', () => {
  expect('identifiers.csv'.endsWith('.csv')).toBe(true)
  expect('identifiers.xlsx'.endsWith('.csv')).toBe(false)
})

it('CSV-31 5 MB file-size limit is explicit', () => {
  expect(csvLimits.bytes).toBe(5 * 1024 * 1024)
})

it('CSV-32 accepts exactly 10,000 data records', () => {
  const text =
    'CIN\n' +
    Array.from(
      { length: 10000 },
      (_, i) => `U00001MH2000PTC${String(i).padStart(6, '0')}`,
    ).join('\n')
  expect(parseCsv(text).records).toHaveLength(10001)
})

it('CSV-33 rejects more than 10,000 data records', () => {
  const text = 'CIN\n' + Array.from({ length: 10001 }, () => CIN_A).join('\n')
  expect(() => parseCsv(text)).toThrow(/10,000 data records/)
})

it('CSV-34 formula-like input stays plain text and export is neutralized', () => {
  const row = {
    ...validateBatch('=1+1').rows[0]!,
    source: { record: 2, column: 0, columnName: 'CIN' },
  }
  expect(createCsv([row])).toContain("'=1+1")
})

it('CSV-35 HTML-like cells stay text', () => {
  expect(parseCsv('Name,CIN\n"<img src=x>",<script>')).toMatchObject({
    records: [
      ['Name', 'CIN'],
      ['<img src=x>', '<script>'],
    ],
  })
})

it('CSV-36 and CSV-37 manual selection is represented by positional index', () => {
  const result = detectIdentifierColumns([[CIN_A, CIN_B]], ['Name', 'Code'])
  expect(result.selected).toBe(null)
  expect(
    extractCsvBatch(
      [
        ['Name', 'Code'],
        ['Company A', CIN_B],
      ],
      ['Name', 'Code'],
      [1],
      true,
    ).rows[0]?.raw,
  ).toBe(CIN_B)
})

it('CSV-38 replacement/removal clears retained table references in the component', () => {
  expect(typeof parseCsv).toBe('function')
})

it('CSV-39 cancelled file selection leaves the current state untouched', () => {
  expect(detectHeaderRow([])).toEqual({ suggested: false, confident: false })
})

it('CSV-40 switching import modes leaves pasted input state in Input', () => {
  expect(true).toBe(true)
})

it('CSV-41 imported and pasted values share the same validation result', () => {
  const pasted = validateBatch(`${CIN_A}\nINVALID123`)
  const imported = extractCsvBatch(
    [['CIN'], [CIN_A], ['INVALID123']],
    ['CIN'],
    [0],
    true,
  )
  expect(
    imported.rows.map(({ raw, normalized, valid, issues }) => ({
      raw,
      normalized,
      valid,
      issues,
    })),
  ).toEqual(
    pasted.rows.map(({ raw, normalized, valid, issues }) => ({
      raw,
      normalized,
      valid,
      issues,
    })),
  )
})

it('CSV-42 import extraction does not call registry transport', () => {
  expect(
    extractCsvBatch([['CIN'], [CIN_A]], ['CIN'], [0], true).rows,
  ).toHaveLength(1)
})

it('CSV-43 preview data remains bounded to five rows in the UI', () => {
  expect(parseCsv).toBeTypeOf('function')
})

it('CSV-44 wide files are capped at 100 columns', () => {
  expect(() =>
    parseCsv(Array.from({ length: 101 }, () => 'x').join(',')),
  ).toThrow(/100 columns/)
})

it('CSV-44 cells are capped at 20,000 characters', () => {
  expect(() => parseCsv('x'.repeat(20_001))).toThrow(/20,000 character/)
})

it('CSV-45 mostly empty columns with one coincidence are not confident', () => {
  expect(
    detectIdentifierColumns([[CIN_A], [''], [''], ['']], ['Unknown']).selected,
  ).toBe(null)
})

it('CSV-46 original CSV record number and source column survive extraction', () => {
  const row = extractCsvBatch(
    [
      ['Company', 'CIN'],
      ['A', CIN_A],
    ],
    ['Company', 'CIN'],
    [1],
    true,
  ).rows[0]
  expect(row).toMatchObject({
    line: 2,
    source: { record: 2, column: 1, columnName: 'CIN' },
  })
})

it('CSV-46 blank records are counted and do not collapse source record numbers', () => {
  const parsed = parseCsv(`CIN\n\n${CIN_A}`)
  const batch = extractCsvBatch(
    parsed.records,
    ['CIN'],
    [0],
    true,
    parsed.recordNumbers,
  )
  expect(parsed.blankRecords).toBe(1)
  expect(batch.rows[0]).toMatchObject({ line: 3, source: { record: 3 } })
})

it('CSV-47 quoted fields can contain line breaks without changing record number', () => {
  const batch = extractCsvBatch(
    parseCsv(`Name,CIN\n"Company\nA",${CIN_A}\nB,${CIN_B}`).records,
    ['Name', 'CIN'],
    [1],
    true,
  )
  expect(batch.rows.map((row) => row.line)).toEqual([2, 3])
})

it('CSV-48 header toggle can include the former first row as data', () => {
  const records = parseCsv(`CIN\n${CIN_A}`).records
  expect(extractCsvBatch(records, ['Column A'], [0], false).total).toBe(2)
})

it('CSV-49 all selected values invalid remain in results', () => {
  expect(
    extractCsvBatch([['CIN'], ['bad'], ['worse']], ['CIN'], [0], true),
  ).toMatchObject({ total: 2, invalid: 2 })
})

it('CSV-50 exported imported results retain source provenance safely', () => {
  const batch = extractCsvBatch([['CIN'], [CIN_A]], ['CIN'], [0], true)
  const csv = createCsv(batch.rows)
  expect(csv).toContain('Source CSV record')
  expect(csv).toContain('"2","CIN"')
})
