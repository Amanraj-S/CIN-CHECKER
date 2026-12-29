import { companyTypes, regions } from './reference'
import type { Decoded, Diagnosis, Field, Issue } from './types'

const layout = [
  ['listing', 'Listing flag', 1, /^[LU]$/, 'letter'],
  ['industry', 'Industry code', 5, /^\d*$/, 'digit'],
  ['state', 'State code', 2, /^[A-Z]*$/, 'letter'],
  ['year', 'Incorporation year', 4, /^\d*$/, 'digit'],
  ['companyType', 'Company type', 3, /^[A-Z]*$/, 'letter'],
  ['registration', 'Registration number', 6, /^\d*$/, 'digit'],
] as const

// Only attribute a shift when exactly one field width explains the whole CIN.
function locateShift(
  id: string,
  currentYear: number,
  issues: Issue[],
): Diagnosis | null {
  const delta = id.length - 21
  if (Math.abs(delta) !== 1) return null
  let match: { diagnosis: Diagnosis; issue: Issue } | undefined
  for (const [field, name, , , unit] of layout) {
    const parts: Diagnosis['parts'] = {}
    let offset = 0
    for (const [key, , width, pattern] of layout) {
      const count = width + (key === field ? delta : 0)
      const code = id.slice(offset, offset + count)
      if (!(key === 'listing' && !code) && !pattern.test(code)) break
      if (key === 'year' && count === 4 && (+code === 0 || +code > currentYear))
        break
      parts[key] = code
      offset += count
    }
    if (offset !== id.length) continue
    if (match) return null
    match = {
      diagnosis: { kind: 'CIN', parts },
      issue: {
        field,
        code: 'length',
        severity: 'error',
        message: `A CIN needs 21 characters. ${name} has one ${delta < 0 ? 'missing' : 'extra'} ${unit}.`,
      },
    }
  }
  if (!match) return null
  issues.push(match.issue)
  return match.diagnosis
}

export function checkCin(
  id: string,
  currentYear: number,
  issues: Issue[],
): Decoded | Diagnosis | null {
  if (id.length !== 21) {
    const diagnosis = locateShift(id, currentYear, issues)
    if (diagnosis) return diagnosis
    issues.push({
      field: 'identifier',
      severity: 'error',
      code: 'length',
      message: `A CIN needs 21 characters. Found ${id.length}. Check the field lengths.`,
    })
    return null
  }

  function segment(
    field: Field,
    name: string,
    start: number,
    length: number,
    kind: 'letters' | 'digits',
  ) {
    const value = id.slice(start - 1, start - 1 + length)
    const invalidCharacters = kind === 'digits' ? /[^0-9]/g : /[^A-Z]/g
    for (const match of value.matchAll(invalidCharacters)) {
      const position = start + match.index!
      issues.push({
        field,
        code: kind,
        severity: 'error',
        position,
        message: `${name} needs ${length} ASCII ${kind}; “${match[0]}” at position ${position} is invalid.`,
      })
    }
    return value
  }

  function decode(
    field: 'state' | 'companyType',
    name: string,
    code: string,
    table: ReadonlyMap<string, string>,
    position: number,
  ) {
    const label = table.get(code) ?? null
    const expectedLength = field === 'state' ? 2 : 3
    if (!label && code.length === expectedLength && /^[A-Z]+$/.test(code)) {
      issues.push({
        field,
        code: 'unknown',
        severity: 'warning',
        position,
        message: `${name} ${code} is unfamiliar. Check the MCA record.`,
      })
    }
    return { code, label }
  }

  const flag = id[0]
  if (flag !== 'L' && flag !== 'U') {
    issues.push({
      field: 'listing',
      code: 'listing',
      severity: 'error',
      position: 1,
      message: 'Start the CIN with L for listed or U for unlisted.',
    })
  }
  const industry = segment('industry', 'Industry code', 2, 5, 'digits')
  const state = decode(
    'state',
    'State code',
    segment('state', 'State code', 7, 2, 'letters'),
    regions,
    7,
  )
  const yearText = segment('year', 'Incorporation year', 9, 4, 'digits')
  const year = Number(yearText)
  if (/^\d{4}$/.test(yearText) && (year === 0 || year > currentYear)) {
    issues.push({
      field: 'year',
      code: 'year',
      severity: 'error',
      position: 9,
      message:
        year === 0
          ? 'Incorporation year cannot be 0000.'
          : `Incorporation year cannot be later than ${currentYear}.`,
    })
  }
  const companyType = decode(
    'companyType',
    'Company type',
    segment('companyType', 'Company type', 13, 3, 'letters'),
    companyTypes,
    13,
  )
  const registration = segment(
    'registration',
    'Registration number',
    16,
    6,
    'digits',
  )
  if (issues.some((issue) => issue.severity === 'error')) return null
  return {
    kind: 'CIN',
    entity: 'Company',
    listing: flag === 'L' ? 'Listed' : 'Unlisted',
    industry,
    state,
    year,
    companyType,
    registration,
  }
}
