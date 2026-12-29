import { expect, it } from 'vitest'
import { validateBatch, limits } from '../src/domain/batch'

it.each(['', ' ', '\r\n\n\r\t', '\u00a0'])(
  'returns zero totals for %j',
  (input) => {
    expect(validateBatch(input)).toEqual({
      total: 0,
      valid: 0,
      invalid: 0,
      duplicates: 0,
      rows: [],
    })
  },
)

it('preserves raw rows and counts warnings, invalid duplicates and lookalikes', () => {
  const batch = validateBatch(
    '\n u01100zz2020xyz000001 \r\nU01100ZZ2020XYZ000001\r<IMG>\n<img>\n\n aaa-0001\nAAA-0001\nAAA–0001\naaa-0001',
  )
  expect(batch).toMatchObject({ total: 8, valid: 5, invalid: 3, duplicates: 4 })
  expect(batch.rows.map((row) => [row.line, row.duplicateOf])).toEqual([
    [2, null],
    [3, 2],
    [4, null],
    [5, 4],
    [7, null],
    [8, 7],
    [9, null],
    [10, 7],
  ])
  expect(batch.rows[2]?.raw).toBe('<IMG>')
  expect(batch.rows[6]?.normalized).toBe('AAA–0001')
  expect(validateBatch('AAA-0001').duplicates).toBe(0)
})

it('accepts the exact UTF-16 limit and rejects one extra unit', () => {
  const raw = '😀'.repeat(limits.characters / 2)
  const batch = validateBatch(raw)
  expect(batch.invalid).toBe(1)
  expect(batch.rows[0]?.raw === raw).toBe(true)
  expect(() => validateBatch(raw + 'x')).toThrow(RangeError)
})

it('processes 10,000 distinct mixed lines with zero-padded serials', () => {
  const rows = Array.from({ length: 10000 }, (_, index) =>
    index % 2 === 0
      ? 'ABC-' + String(index).padStart(4, '0')
      : 'U00001MH2000PTC' + String(index).padStart(6, '0'),
  )
  const batch = validateBatch(rows.join('\r\n'))
  expect(batch).toMatchObject({
    total: 10000,
    valid: 10000,
    invalid: 0,
    duplicates: 0,
  })
  expect(batch.rows.at(-1)).toMatchObject({
    line: 10000,
    details: { registration: '009999' },
  })
})

it('accepts exactly the row budget with interspersed blank lines', () => {
  const input = '\nAAA-0001\r\n'.repeat(limits.rows)
  const batch = validateBatch(input)
  expect(batch).toMatchObject({
    total: limits.rows,
    valid: limits.rows,
    duplicates: limits.rows - 1,
  })
  expect(batch.rows.at(-1)).toMatchObject({
    line: limits.rows * 2,
    duplicateOf: 2,
  })
  expect(() => validateBatch(input + '?')).toThrow(RangeError)
})
