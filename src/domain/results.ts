import type { BatchRow } from './types'

export function entityLabel(row: BatchRow) {
  if (row.details) return row.details.entity
  if (row.diagnosis?.kind === 'LLPIN') return 'Likely LLP'
  if (row.diagnosis?.kind === 'CIN') return 'Likely Company'
  return 'Unknown'
}

export function formatLabel(valid: boolean) {
  return valid ? 'Valid format' : 'Invalid format'
}

export const defaultFilters = {
  search: '',
  format: 'All formats',
  entity: 'All entities',
  duplicates: 'All rows',
}

export type Filters = typeof defaultFilters

function matches(row: BatchRow, query: string) {
  if (row.normalized.includes(query)) return true
  const data = row.details
  if (data?.kind !== 'CIN') return false
  return [data.state.label, data.companyType.label, data.listing].some(
    (label) => label?.toUpperCase().includes(query),
  )
}

export function filterRows(rows: BatchRow[], filters: Filters) {
  const query = filters.search.trim().toUpperCase()
  const groups = filters.duplicates === 'Duplicate groups'
  // Include the first occurrence even when its repeats are on another page.
  const origins = new Set<number>()
  if (groups)
    for (const row of rows)
      if (row.duplicateOf !== null) origins.add(row.duplicateOf)

  return rows.filter((row) => {
    if (filters.format === 'Valid' && !row.valid) return false
    if (filters.format === 'Invalid' && row.valid) return false
    if (filters.format === 'Review' && !(row.valid && row.issues.length))
      return false
    if (
      filters.entity !== 'All entities' &&
      (row.valid ? row.details.kind : row.diagnosis?.kind) !== filters.entity
    )
      return false
    if (filters.duplicates === 'First only' && row.duplicateOf !== null)
      return false
    if (filters.duplicates === 'Repeats only' && row.duplicateOf === null)
      return false
    if (groups && row.duplicateOf === null && !origins.has(row.line))
      return false
    return !query || matches(row, query)
  })
}
