import { useState } from 'react'
import { Download, Search } from 'lucide-react'
import { Button } from './Button'
import { defaultFilters, type Filters } from '../domain/results'
import { downloadCsv } from '../domain/csv'
import type { BatchRow } from '../domain/types'

const menus = [
  ['format', 'Format', ['All formats', 'Valid', 'Invalid', 'Review']],
  ['entity', 'Entity', ['All entities', 'CIN', 'LLPIN']],
  [
    'duplicates',
    'Duplicates',
    ['All rows', 'Duplicate groups', 'Repeats only', 'First only'],
  ],
] as const

export function ResultTools({
  filters,
  change,
  rows,
  total,
}: {
  filters: Filters
  change: (next: Filters) => void
  rows: BatchRow[]
  total: number
}) {
  const [failed, setFailed] = useState(false)
  function update(next: Filters) {
    setFailed(false)
    change(next)
  }
  function save() {
    try {
      downloadCsv(rows)
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }
  const field =
    'min-h-11 w-full min-w-0 rounded-lg border border-muted bg-white px-2 text-base font-normal text-ink md:text-sm'
  return (
    <div className="mb-4 space-y-3 text-sm">
      <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-[2fr_1fr_1fr_1.3fr]">
        <label className="min-w-0 font-medium sm:col-span-3 md:col-span-1">
          Search results
          <span className="relative mt-1 block">
            <Search
              className="absolute top-3.5 left-3 text-slate-500"
              size={16}
              aria-hidden="true"
            />
            <input
              type="search"
              className={field + ' pl-9'}
              placeholder="ID, state or company type"
              value={filters.search}
              onChange={(e) => update({ ...filters, search: e.target.value })}
            />
          </span>
        </label>
        {menus.map(([key, label, options]) => (
          <label key={key} className="min-w-0 font-medium">
            {label}
            <select
              className={field + ' mt-1'}
              value={filters[key]}
              onChange={(e) => update({ ...filters, [key]: e.target.value })}
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option === 'Valid' || option === 'Invalid'
                    ? option + ' format'
                    : option}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span aria-live="polite" className="text-slate-600">
          {rows.length.toLocaleString('en-US')} of{' '}
          {total.toLocaleString('en-US')} results
        </span>
        <button
          type="button"
          className="action text-primary"
          disabled={
            !filters.search &&
            menus.every(([key]) => filters[key] === defaultFilters[key])
          }
          onClick={() => update(defaultFilters)}
        >
          Reset filters
        </button>
        <Button
          className="w-full sm:ml-auto sm:w-auto"
          disabled={!rows.length}
          onClick={save}
        >
          <Download size={16} aria-hidden="true" />
          Export CSV
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-error">
          Couldn’t create the CSV. Try exporting fewer results.
        </p>
      )}
      {!rows.length && (
        <p className="rounded-xl bg-tint p-4 text-center">
          No matches. Change your search or reset the filters.
        </p>
      )}
    </div>
  )
}
