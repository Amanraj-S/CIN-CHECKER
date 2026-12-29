import { expect, it } from 'vitest'
import { validateIdentifier } from '../src/domain/batch'

it.each([' AAA-0000 ', 'aaa-1234', 'ZZZ-9999', '\tAbC-0012\t'])(
  'retains the full domestic serial for %s',
  (raw) => {
    const result = validateIdentifier(raw)
    expect(result.valid).toBe(true)
    expect(result.issues).toEqual([])
    expect(result.details).toEqual({
      kind: 'LLPIN',
      entity: 'LLP',
      prefix: raw.trim().slice(0, 3).toUpperCase(),
      serial: raw.trim().slice(-4),
    })
  },
)

it.each([
  ['AB-1234', 'prefix'],
  ['ABCD-1234', 'prefix'],
  ['AAA-12345', 'serial'],
  ['AAA-1234-', 'separator'],
  ['AAA_1234', 'separator'],
  ['AAA -1234', 'prefix'],
  ['AAA-12 4', 'serial'],
  ['AAA-１２３４', 'serial'],
  ['AAA-1\u200b23', 'serial'],
  ['AſA-1234', 'prefix'],
  ['AАA-1234', 'prefix'],
  ['AAA-12/4', 'serial'],
])('rejects %s with a field-specific explanation', (raw, field) => {
  const result = validateIdentifier(raw)
  expect(result.valid).toBe(false)
  expect(result.details).toBeNull()
  expect(result.issues).toContainEqual(
    expect.objectContaining({
      field,
      severity: 'error',
      message: expect.stringMatching(/\S/),
    }),
  )
})

it.each([
  ['', 'empty'],
  [' \t', 'empty'],
  ['F00001', 'unsupported'],
  ['f-0001', 'unsupported'],
  ['123', 'ambiguous'],
  ['?', 'ambiguous'],
])('explains unclassified input %j', (id, code) => {
  expect(validateIdentifier(id)).toMatchObject({
    valid: false,
    details: null,
    issues: [{ code, field: 'identifier', severity: 'error' }],
  })
})

it('diagnoses both counts for an LLPIN missing a hyphen and containing five digits', () => {
  expect(
    validateIdentifier('AAA12345').issues.map((issue) => issue.field),
  ).toEqual(['separator', 'serial'])
})
