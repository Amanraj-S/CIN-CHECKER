import { expect, it } from 'vitest'
import { validateBatch } from '../src/domain/batch'
import { defaultFilters, filterRows, type Filters } from '../src/domain/results'
import { createCsv } from '../src/domain/csv'

const batch = validateBatch(
  ' aaa-0001 \n\nL17110MH1973PLC019786\nAAA-0001\n?\nU01100ZZ2020XYZ000001\n?',
)
function lines(changes: Partial<Filters>) {
  return filterRows(batch.rows, { ...defaultFilters, ...changes }).map(
    (row) => row.line,
  )
}
it('combines partial ID, state, type, format and entity searches', () => {
  expect(lines({ search: '  aAa-0 ', entity: 'LLPIN' })).toEqual([1, 4])
  expect(
    lines({ search: 'maharashtra', entity: 'CIN', format: 'Valid' }),
  ).toEqual([3])
  expect(lines({ search: 'public limited' })).toEqual([3])
  expect(lines({ format: 'Review' })).toEqual([6])
  expect(lines({ format: 'Invalid', entity: 'CIN' })).toEqual([])
  expect(lines({ format: 'Valid' })).toEqual([1, 3, 4, 6])
})
it('retains first input lines and groups invalid repeats too', () => {
  expect(lines({ duplicates: 'Duplicate groups' })).toEqual([1, 4, 5, 7])
  expect(lines({ duplicates: 'Repeats only', format: 'Invalid' })).toEqual([7])
  expect(lines({ duplicates: 'First only' })).toEqual([1, 3, 5, 6])
  expect(lines({})).toEqual([1, 3, 4, 5, 6, 7])
})
it('writes line references, original spacing, escaped quotes and zero-padded fields', () => {
  const csv = createCsv(
    validateBatch(' aaA-0001 \nAAA-0001\nL17110MH1973PLC019786\nBad,"value"')
      .rows,
  )
  expect(csv).toContain('"1"," aaA-0001 ","AAA-0001","Valid format"')
  expect(csv).toContain('"2","AAA-0001","AAA-0001","Valid format","1"')
  expect(csv).toContain('"AAA","0001"')
  expect(csv).toContain('"019786"')
  expect(csv).toContain('"Bad,""value"""')
})
it('omits redundant original input and empty columns in a paste export', () => {
  const csv = createCsv(validateBatch('AAA-1234\n?').rows)
  expect(csv.split('\r\n')[0]).toBe(
    '"Line","Identifier","Format","Issues","Entity","LLPIN prefix","LLPIN serial"',
  )
})
it.each([
  '=2+2',
  ' +12',
  '-5',
  '@SUM(A1)',
  '\ttext',
  '\u0000=1',
  '  ＝1',
  '\u200b@x',
])('guards spreadsheet input %j', (value) => {
  const csv = createCsv(validateBatch(value).rows)
  expect(csv).toContain(`"1","'${value}","`)
  if (value.startsWith('\t')) expect(csv).toContain('"TEXT","Invalid format"')
  else
    expect(csv).toContain(`"'${value.trim().toUpperCase()}","Invalid format"`)
})
it('filters and exports 10,000 rows across page boundaries', () => {
  const rows = validateBatch('AAA-0001\nBBB-0002\n'.repeat(5000)).rows
  const matches = filterRows(rows, {
    ...defaultFilters,
    search: 'bbb',
    duplicates: 'Repeats only',
  })
  expect(matches).toHaveLength(4999)
  const csv = createCsv(matches)
  expect(csv.split('\r\n')).toHaveLength(5001)
  expect(csv).toContain('"10000","BBB-0002","Valid format","2"')
})
