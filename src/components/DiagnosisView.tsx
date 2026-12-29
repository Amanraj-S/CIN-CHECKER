import { CircleAlert } from 'lucide-react'
import type { Diagnosis, Field, Issue } from '../domain/types'
import { regions, companyTypes } from '../domain/reference'

const labels: Record<Field, string> = {
  identifier: 'Identifier',
  listing: 'Listing status',
  industry: 'Industry code',
  state: 'State or region',
  year: 'Incorporation year',
  companyType: 'Company type',
  registration: 'Registration number',
  prefix: 'Prefix',
  separator: 'Separator',
  serial: 'Serial number',
}

function meaning(field: Field, code: string) {
  switch (field) {
    case 'state':
      return regions.get(code)
    case 'companyType':
      return companyTypes.get(code)
    case 'listing':
      return code === 'L' ? 'Listed company' : 'Unlisted company'
    case 'industry':
      return '5-digit industry code'
    case 'registration':
      return '6-digit registration number'
    case 'year':
      return 'Year of incorporation'
    case 'prefix':
      return 'Three-letter prefix'
    case 'separator':
      return 'Hyphen'
    case 'serial':
      return '4-digit serial number'
  }
}

export function DiagnosisView({
  diagnosis,
  issues,
}: {
  diagnosis: Diagnosis
  issues: Issue[]
}) {
  const cards = Object.entries(diagnosis.parts).map(([key, code]) => {
    const field = key as Field
    const errors = issues.filter((issue) => issue.field === field)
    const missing = field === 'separator' && !code
    return {
      field,
      display: missing ? 'Missing hyphen' : code || 'Missing',
      invalid: errors.length > 0,
      description: errors.length
        ? errors.map((issue) => issue.message).join(' ')
        : meaning(field, code),
    }
  })
  return (
    <section
      aria-label="Character breakdown"
      className="space-y-3 rounded-2xl border border-line bg-white p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-ink">
          Character breakdown
        </h3>
        <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-error">
          Invalid format
        </span>
      </div>
      <div
        dir="ltr"
        className="flex flex-wrap justify-center gap-1 rounded-xl bg-tint px-2 py-3 font-mono font-semibold"
      >
        {cards.map((card) => (
          <bdi
            key={card.field}
            aria-label={`${labels[card.field]}: ${card.display}`}
            className={`min-w-0 rounded-md px-2 py-1.5 whitespace-pre-wrap wrap-anywhere ${card.invalid ? 'bg-red-200/50 text-error' : 'bg-white text-primary'}`}
          >
            {card.display}
          </bdi>
        ))}
      </div>
      <dl className="grid gap-2 sm:grid-cols-2">
        {cards.map((card) => (
          <div
            key={card.field}
            className={`min-w-0 rounded-xl border p-3 ${card.invalid ? 'border-red-300 text-error' : 'border-line text-ink'}`}
          >
            <dt className="text-slate-600">{labels[card.field]}</dt>
            <dd className="my-1 font-mono text-lg font-semibold whitespace-pre-wrap wrap-anywhere">
              <bdi>{card.display}</bdi>
            </dd>
            <dd
              className={`flex items-start gap-2 ${card.invalid ? 'text-error' : 'text-slate-600'}`}
            >
              {card.invalid && (
                <CircleAlert
                  aria-hidden="true"
                  size={16}
                  className="mt-0.5 shrink-0"
                />
              )}
              {card.description}
            </dd>
          </div>
        ))}
      </dl>
      {diagnosis.suggestion && (
        <p className="rounded-lg bg-tint px-3 py-2">
          Suggested correction:{' '}
          <code className="font-semibold text-primary">
            {diagnosis.suggestion}
          </code>
        </p>
      )}
    </section>
  )
}
