import { companyTypes, regions } from './reference'
import type { Decoded, Field, Issue } from './types'

export function checkCin(
  id: string,
  currentYear: number,
  issues: Issue[],
): Decoded | null {
  if (id.length !== 21) {
    issues.push({
      field: 'identifier',
      severity: 'error',
      code: 'length',
      message: `A CIN needs 21 characters. Found ${id.length}.`,
    })
    return null
  }

  // Only use fixed positions when every field is aligned.
  function segment(
    field: Field,
    name: string,
    start: number,
    length: number,
    kind: 'letters' | 'digits',
  ) {
    const value = id.slice(start - 1, start - 1 + length)
    const offset = value.search(kind === 'digits' ? /[^0-9]/ : /[^A-Z]/)
    if (offset !== -1) {
      const position = start + offset
      issues.push({
        field,
        code: kind,
        severity: 'error',
        position,
        message: `${name} needs ${length} ASCII ${kind}. Check position ${position}.`,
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
    if (!label && /^[A-Z]+$/.test(code)) {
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
