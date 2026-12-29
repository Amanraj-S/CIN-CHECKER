import { expect, it } from 'vitest'
import { validateIdentifier, validateBatch, limits } from '../src/domain/batch'

it('rejects oversized submissions as a whole and keeps long invalid rows intact', () => {
  expect(() => validateBatch('x'.repeat(limits.characters + 1))).toThrow(
    RangeError,
  )
  expect(() => validateBatch('AAA-1234\n'.repeat(limits.rows + 1))).toThrow(
    /nonblank rows/,
  )
  const long = 'A'.repeat(5000)
  expect(validateBatch(long).rows[0]).toMatchObject({ raw: long, valid: false })
})

it('decodes the assignment CIN and preserves leading zeros', () => {
  expect(validateIdentifier('L17110MH1973PLC019786')).toMatchObject({
    valid: true,
    issues: [],
    details: {
      kind: 'CIN',
      entity: 'Company',
      listing: 'Listed',
      industry: '17110',
      state: { code: 'MH', label: 'Maharashtra' },
      year: 1973,
      companyType: { code: 'PLC', label: 'Public limited' },
      registration: '019786',
    },
  })
})

it.each([
  ['U22211PN1872PTC000006', 'Maharashtra (Pune)', 'Private limited'],
  [
    'U01222TZ2007FTC016577',
    'Tamil Nadu (Coimbatore)',
    'Private limited with foreign association',
  ],
  ['U52330OR2014OPC018240', 'Odisha', 'One person company'],
  ['U40101UR2004SGC028675', 'Uttarakhand', 'State government company'],
  [
    'U17291UR2005NPL030833',
    'Uttarakhand',
    'Non-profit (historical Section 25 code)',
  ],
])('recognizes the encoded fields in %s', (id, state, type) => {
  expect(validateIdentifier(id)).toMatchObject({
    valid: true,
    issues: [],
    details: {
      listing: 'Unlisted',
      state: { label: state },
      companyType: { label: type },
    },
  })
})

it('reports all six malformed CIN segments independently', () => {
  const result = validateIdentifier('X17A10M1197ZP2C01978B')
  expect(result.valid).toBe(false)
  expect(result.issues.map((i) => [i.field, i.position])).toEqual([
    ['listing', 1],
    ['industry', 4],
    ['state', 8],
    ['year', 12],
    ['companyType', 14],
    ['registration', 21],
  ])
})

it('preserves well-shaped unknown codes for review', () => {
  const result = validateIdentifier('U01100ZZ2020XYZ000001')
  expect(result).toMatchObject({
    valid: true,
    details: {
      state: { code: 'ZZ', label: null },
      companyType: { code: 'XYZ', label: null },
    },
  })
  expect(result.issues.map((i) => i.severity)).toEqual(['warning', 'warning'])
})

it('checks the current year without imposing a modern lower bound', () => {
  const id = 'L50403WB1862PLC000114'
  expect(validateIdentifier(id, 1862).valid).toBe(true)
  expect(validateIdentifier(id, 1861).issues[0]?.code).toBe('year')
  expect(validateIdentifier(id.replace('1862', '0000')).valid).toBe(false)
  expect(validateIdentifier(id.slice(1)).issues.map((i) => i.code)).toEqual([
    'length',
  ])
})

it('keeps LLPIN fields separate from company data', () => {
  expect(validateIdentifier(' aaa-0565 ').details).toEqual({
    kind: 'LLPIN',
    entity: 'LLP',
    prefix: 'AAA',
    serial: '0565',
  })
})

it.each([
  ['AAA1234', ['identifier', 'separator']],
  ['AA--1234', ['separator', 'prefix']],
  ['AAA-123', ['identifier', 'serial']],
  ['A1B-00X4', ['prefix', 'serial']],
  ['AAA–1234', ['separator']],
  ['KAA-1234', ['prefix']],
] as const)('explains %s without repairing it', (id, fields) => {
  const result = validateIdentifier(id)
  expect(result.valid).toBe(false)
  expect(result.issues.map((i) => i.field)).toEqual(fields)
})

it('preserves physical lines, original text and repeated errors', () => {
  const input = '\r\n aaa-1234 \n\t\rAAA-1234\r\nL17110MH1973PLC019786\n?\n?'
  const batch = validateBatch(input)
  expect(batch).toMatchObject({ total: 5, valid: 3, invalid: 2, duplicates: 2 })
  expect(batch.rows[0]).toMatchObject({
    raw: ' aaa-1234 ',
    normalized: 'AAA-1234',
  })
  expect(batch.rows.map((r) => [r.line, r.duplicateOf])).toEqual([
    [2, null],
    [4, 2],
    [5, null],
    [6, null],
    [7, 6],
  ])
  expect(validateBatch(' \n\t').rows).toEqual([])
})
