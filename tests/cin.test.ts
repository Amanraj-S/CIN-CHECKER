import { expect, it, vi } from 'vitest'
import { validateIdentifier, validateBatch } from '../src/domain/batch'

const example = 'L17110MH1973PLC019786'

// Corrupt exactly one position so a misplaced slice cannot pass by accident.
for (const [field, first, last, bad] of [
  ['listing', 1, 1, 'X'],
  ['industry', 2, 6, 'A'],
  ['state', 7, 8, '9'],
  ['year', 9, 12, 'X'],
  ['companyType', 13, 15, '0'],
  ['registration', 16, 21, 'X'],
] as const) {
  for (let position = first; position <= last; position++) {
    it(`rejects an incorrect ${field} character at position ${position}`, () => {
      const input =
        example.slice(0, position - 1) + bad + example.slice(position)
      const result = validateIdentifier(input)
      expect(result.valid).toBe(false)
      expect(result.details).toBeNull()
      expect(result.issues).toMatchObject([
        {
          severity: 'error',
          field,
          position,
          message: expect.stringMatching(/\S/),
        },
      ])
    })
  }
}

it.each(['U17110MH1973PLC019786', 'L17110MH1973PLC019786'])(
  'keeps public ownership independent of listing for %s',
  (id) => {
    expect(validateIdentifier(id).details).toMatchObject({
      listing: id.startsWith('U') ? 'Unlisted' : 'Listed',
      companyType: { label: 'Public limited' },
    })
  },
)

it.each([
  ['GOI', 'Union government company'],
  ['SGC', 'State government company'],
  ['PLC', 'Public limited'],
  ['PTC', 'Private limited'],
  ['OPC', 'One person company'],
  ['ULL', 'Public unlimited'],
  ['ULT', 'Private unlimited'],
  ['FLC', 'Public limited with foreign association'],
  ['FTC', 'Private limited with foreign association'],
  ['GAP', 'Public guarantee or association'],
  ['GAT', 'Private guarantee or association'],
  ['NPL', 'Non-profit (historical Section 25 code)'],
])('decodes %s with padded fields', (code, label) => {
  expect(validateIdentifier('U00001MH2000' + code + '000000')).toMatchObject({
    valid: true,
    issues: [],
    details: {
      industry: '00001',
      companyType: { code, label },
      registration: '000000',
    },
  })
})

it.each([
  ['PN', 'Maharashtra (Pune)'],
  ['TZ', 'Tamil Nadu (Coimbatore)'],
  ['DD', 'Daman and Diu'],
  ['DN', 'Dadra and Nagar Haveli'],
  ['OR', 'Odisha'],
  ['UR', 'Uttarakhand'],
  ['TG', 'Telangana'],
])('retains registrar or historical code %s', (code, label) => {
  expect(validateIdentifier(example.replace('MH', code))).toMatchObject({
    issues: [],
    details: { state: { code, label } },
  })
})

it('retains independent warnings even when another field fails', () => {
  expect(validateIdentifier('U01100ZZ2099XYZ000001', 2026)).toMatchObject({
    valid: false,
    details: null,
    issues: [
      { field: 'state', severity: 'warning', position: 7 },
      { field: 'year', severity: 'error', position: 9 },
      { field: 'companyType', severity: 'warning', position: 13 },
    ],
  })
})

it('uses midnight in India as the year boundary', () => {
  vi.useFakeTimers()
  try {
    const id = example.replace('1973', '2027')
    vi.setSystemTime(new Date('2026-12-31T18:29:59Z'))
    expect(validateIdentifier(id).valid).toBe(false)
    vi.setSystemTime(new Date('2026-12-31T18:30:00Z'))
    expect(validateBatch(id).valid).toBe(1)
  } finally {
    vi.useRealTimers()
  }
})

it.each([example.slice(0, -1), example + '1', example.slice(0, 8)])(
  'reports only a length issue for %s',
  (id) => {
    expect(validateIdentifier(id).issues).toMatchObject([
      { code: 'length', message: expect.stringContaining('21') },
    ])
  },
)

it('keeps a 21-character CIN with corrupt initial fields aligned', () => {
  expect(
    validateIdentifier('ABC-' + example.slice(4)).issues.map((i) => [
      i.field,
      i.position,
    ]),
  ).toEqual([
    ['listing', 1],
    ['industry', 2],
    ['industry', 3],
    ['industry', 4],
  ])
})
