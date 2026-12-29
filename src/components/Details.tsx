import { DiagnosisView } from './DiagnosisView'
import { Registry } from './Registry'
import type { BatchRow } from '../domain/types'

export function Details({ row }: { row: BatchRow }) {
  const data = row.details
  return (
    <div className="space-y-3 rounded-xl bg-tint p-4 text-sm text-slate-800">
      {data?.kind === 'CIN' && (
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            ['Listing', data.listing],
            ['Industry code', data.industry],
            [
              'State or region',
              (data.state.label ?? 'Unrecognized') +
                ' (' +
                data.state.code +
                ')',
            ],
            ['Year of incorporation', String(data.year)],
            [
              'Company type',
              (data.companyType.label ?? 'Unrecognized') +
                ' (' +
                data.companyType.code +
                ')',
            ],
            ['Registration number', data.registration],
          ].map(([name, value]) => (
            <div key={name}>
              <dt className="text-xs font-medium text-slate-600">{name}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {data?.kind === 'LLPIN' && (
        <p>
          LLPINs contain a prefix ({data.prefix}) and serial number (
          {data.serial}). Listing, state, incorporation year and company type
          are unavailable.
        </p>
      )}
      {!row.valid && row.diagnosis && (
        <DiagnosisView diagnosis={row.diagnosis} issues={row.issues} />
      )}
      {(row.valid || !row.diagnosis) && row.issues.length > 0 && (
        <ul className="space-y-1">
          {row.issues.map((issue) => (
            <li
              className={
                issue.severity === 'error' ? 'text-error' : 'text-amber-900'
              }
              key={issue.field}
            >
              {issue.severity === 'warning' ? 'Review — ' : 'Error — '}
              {issue.message}
            </li>
          ))}
        </ul>
      )}
      {row.valid && <Registry id={row.normalized} />}
      <div>
        Original input
        <pre className="mt-1 max-h-28 overflow-auto rounded-md bg-white px-2 py-1 text-sm">
          <bdi>{row.raw}</bdi>
        </pre>
      </div>
    </div>
  )
}
