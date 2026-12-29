import { expect, it } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { validateIdentifier, validateBatch } from '../src/domain/batch'
import { Details } from '../src/components/Details'
import { entityLabel, formatLabel } from '../src/domain/results'

it.each([
  ['AAA1234', 'AAA', '', '1234', ['separator'], /missing hyphen/i, 'AAA-1234'],
  ['AAA-123', 'AAA', '-', '123', ['serial'], /missing digit/i, undefined],
  ['AAA-12345', 'AAA', '-', '12345', ['serial'], /extra digit/i, undefined],
  ['AA-1234', 'AA', '-', '1234', ['prefix'], /missing letter/i, undefined],
  [
    'AAA_1234',
    'AAA',
    '_',
    '1234',
    ['separator'],
    /incorrect separator/i,
    'AAA-1234',
  ],
  [
    'AAA--1234',
    'AAA',
    '--',
    '1234',
    ['separator'],
    /extra separator/i,
    'AAA-1234',
  ],
  [
    'AAA123',
    'AAA',
    '',
    '123',
    ['separator', 'serial'],
    /missing digit/i,
    undefined,
  ],
  ['AAA-12A4', 'AAA', '-', '12A4', ['serial'], /position 7/i, undefined],
] as const)(
  'preserves the actual fields of %s',
  (id, prefix, separator, serial, fields, message, suggestion) => {
    const row = validateBatch(id).rows[0]!
    expect(row).toMatchObject({
      raw: id,
      normalized: id,
      valid: false,
      details: null,
    })
    if (row.valid) throw new Error('Expected invalid format')
    expect(row.diagnosis?.parts).toEqual({ prefix, separator, serial })
    expect(row.diagnosis?.suggestion).toBe(suggestion)
    expect(row.issues.map((issue) => issue.field)).toEqual(fields)
    expect(row.issues.at(-1)?.message).toMatch(message)
    expect(entityLabel(row)).toBe('Likely LLP')
    expect(formatLabel(row.valid)).toBe('Invalid format')
  },
)

it('keeps the suggestion separate from the submitted ID', () => {
  const row = validateBatch('AAA1234').rows[0]!
  render(<Details row={row} />)
  try {
    expect(screen.getByLabelText('Serial number: 1234')).toBeTruthy()
    expect(screen.getByLabelText('Separator: Missing hyphen')).toBeTruthy()
    expect(
      screen.getByText('Missing hyphen after the first three letters.'),
    ).toBeTruthy()
    expect(screen.getByText('AAA-1234')).toBeTruthy()
    expect(screen.getByText('AAA1234')).toBeTruthy()
    expect(screen.queryByText('Check Registry')).toBeNull()
  } finally {
    cleanup()
  }
})

it('labels AAA-1234 as valid format', () => {
  const result = validateIdentifier('AAA-1234')
  expect(result).toMatchObject({
    valid: true,
    details: { entity: 'LLP', prefix: 'AAA', serial: '1234' },
    issues: [],
  })
  expect(formatLabel(result.valid)).toBe('Valid format')
})

it.each([
  ['L7411KA2013PLC096530', 'industry'],
  ['L74110K2013PLC096530', 'state'],
  ['L74110KA2013PLCC096530', 'companyType'],
  ['L74110KA2013PLC09653', 'registration'],
])('isolates a single CIN shift in %s', (id, field) => {
  const result = validateIdentifier(id)
  expect(result).toMatchObject({
    valid: false,
    details: null,
    issues: [{ field, code: 'length' }],
  })
  if (!result.valid) expect(result.diagnosis?.suggestion).toBeUndefined()
})

it.each(['?', '123', '12-34', 'AAAA1234', 'L7411K2013PL096530'])(
  'avoids inferring a repair for %s',
  (id) => {
    const result = validateIdentifier(id)
    expect(result.valid).toBe(false)
    if (!result.valid) expect(result.diagnosis).toBeUndefined()
  },
)
