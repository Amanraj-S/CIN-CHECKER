import { entityLabel, formatLabel } from '../domain/results'
import { useState, useRef, useEffect, useMemo } from 'react'
import { defaultFilters, filterRows, type Filters } from '../domain/results'
import { ResultTools } from './ResultTools'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleX,
  Copy,
  TriangleAlert,
} from 'lucide-react'
import type { Batch } from '../domain/batch'
import type { BatchRow } from '../domain/types'
import { Details } from './Details'

const pageSize = 25

function ResultRow({ row }: { row: BatchRow }) {
  const [expanded, setExpanded] = useState(false)
  const [copy, setCopy] = useState('')
  const warning = row.valid && row.issues.length > 0
  const Icon = row.valid ? CircleCheck : CircleX
  async function copyId() {
    try {
      await navigator.clipboard.writeText(row.normalized)
      setCopy('Copied')
    } catch {
      setExpanded(true)
      setCopy('Copy failed. Select the text below.')
    }
  }
  return (
    <tbody className="result-row">
      <tr>
        <td className="text-slate-600">
          <span className="md:sr-only">Line </span>
          {row.line}
        </td>
        <td className="id-cell">
          <code className="block truncate">
            <bdi>{row.normalized}</bdi>
          </code>
          {row.raw !== row.normalized && (
            <span className="text-xs text-slate-600">Normalized</span>
          )}
          {row.source && (
            <span className="block text-xs text-slate-600">
              CSV column: <bdi>{row.source.columnName}</bdi> (column{' '}
              {row.source.column + 1})
            </span>
          )}
          {row.duplicateOf !== null && (
            <div className="text-xs text-primary">
              Repeat of line {row.duplicateOf}
            </div>
          )}
        </td>
        <td>{entityLabel(row)}</td>
        <td>
          <span
            className={`inline-flex items-center gap-1.5 font-medium ${row.valid ? 'text-success' : 'text-error'}`}
          >
            <Icon size={16} aria-hidden="true" />
            {formatLabel(row.valid)}
          </span>
          {warning && (
            <span className="flex items-center gap-1 text-xs text-warning">
              <TriangleAlert size={14} aria-hidden="true" />
              Review
            </span>
          )}
        </td>
        <td className="controls">
          <div className="flex items-center justify-end">
            <button
              type="button"
              aria-label={`Copy ID on line ${row.line}`}
              title="Copy normalized ID"
              className="action w-11 justify-center text-slate-600"
              onClick={() => void copyId()}
            >
              <Copy size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-expanded={expanded}
              aria-label={`Details for line ${row.line}`}
              className="action px-1 text-primary"
              onClick={() => setExpanded(!expanded)}
            >
              Details
              <ChevronDown
                aria-hidden="true"
                size={16}
                className={expanded ? 'rotate-180' : ''}
              />
            </button>
          </div>
          <span aria-live="polite" className="block text-right text-xs">
            {copy}
          </span>
        </td>
      </tr>
      {!expanded && row.issues.length > 0 && (
        <tr>
          <td colSpan={5} className="issue">
            <ul className="space-y-1">
              {row.issues.map((issue) => (
                <li
                  key={`${issue.field}-${issue.position ?? issue.code}`}
                  className={
                    issue.severity === 'error' ? 'text-error' : 'text-warning'
                  }
                >
                  {issue.message}
                </li>
              ))}
            </ul>
          </td>
        </tr>
      )}
      {expanded && (
        <tr>
          <td colSpan={5} className="issue">
            <Details row={row} />
          </td>
        </tr>
      )}
    </tbody>
  )
}

export function Results({ batch }: { batch: Batch }) {
  const [page, setPage] = useState(1)
  const heading = useRef<HTMLHeadingElement>(null)
  const [filters, setFilters] = useState(defaultFilters)
  const matches = useMemo(
    () => filterRows(batch.rows, filters),
    [batch, filters],
  )
  const pages = Math.ceil(matches.length / pageSize)
  const start = (page - 1) * pageSize
  const visible = matches.slice(start, start + pageSize)
  function updateFilters(next: Filters) {
    setFilters(next)
    setPage(1)
  }
  function changePage(next: number) {
    setPage(next)
    focusResults()
  }
  function focusResults() {
    heading.current?.focus()
    heading.current?.scrollIntoView?.({ block: 'start' })
  }
  useEffect(focusResults, [batch])
  return (
    <section aria-labelledby="results-heading" className="mt-8 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          ref={heading}
          tabIndex={-1}
          id="results-heading"
          className="scroll-mt-4 text-2xl font-bold tracking-tight"
        >
          Results
          <span className="sr-only">
            {pages ? `, page ${page} of ${pages}` : ', no matches'}
          </span>
        </h2>
        <a href="#identifiers" className="action text-primary">
          Edit IDs
        </a>
      </div>
      <dl className="my-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ['Total IDs', batch.total, 'text-ink'],
            ['Valid format', batch.valid, 'text-success'],
            ['Invalid format', batch.invalid, 'text-error'],
            ['Duplicates', batch.duplicates, 'text-primary'],
          ] as const
        ).map(([name, count, color]) => (
          <div
            key={name}
            className="rounded-xl border border-line bg-white px-4 py-3"
          >
            <dt className="text-sm text-slate-600">{name}</dt>
            <dd className={`text-2xl font-semibold tabular-nums ${color}`}>
              {count.toLocaleString('en-US')}
            </dd>
          </div>
        ))}
      </dl>
      <ResultTools
        filters={filters}
        change={updateFilters}
        rows={matches}
        total={batch.total}
      />
      {visible.length > 0 && (
        <table className="results w-full table-fixed text-left text-sm">
          <caption className="sr-only">Format results by input line</caption>
          <thead className="bg-tint text-slate-700">
            <tr>
              <th className="w-16">Line</th>
              <th>Identifier</th>
              <th className="w-26">Entity</th>
              <th className="w-26">Format</th>
              <th className="w-40 text-right">Actions</th>
            </tr>
          </thead>
          {visible.map((row) => (
            <ResultRow key={row.line} row={row} />
          ))}
        </table>
      )}
      {pages > 1 && (
        <nav
          aria-label="Result pages"
          className="mt-4 flex flex-wrap items-center justify-between gap-1 text-sm"
        >
          <button
            className="action px-2 text-primary"
            disabled={page === 1}
            onClick={() => changePage(page - 1)}
          >
            <ChevronLeft
              size={18}
              aria-hidden="true"
              className="hidden sm:block"
            />
            Previous<span className="sr-only"> page</span>
          </button>
          <label>
            Page{' '}
            <select
              aria-label="Page"
              className="min-h-11 rounded-lg border border-muted bg-white px-1"
              value={page}
              onChange={(e) => changePage(Number(e.target.value))}
            >
              {Array.from({ length: pages }, (_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>{' '}
            of {pages}
          </label>
          <button
            aria-label="Next page"
            className="action px-2 text-primary"
            disabled={page === pages}
            onClick={() => changePage(page + 1)}
          >
            Next
            <ChevronRight size={18} />
          </button>
        </nav>
      )}
    </section>
  )
}
