import { DiagnosisView } from './DiagnosisView'
import { CircleAlert } from 'lucide-react'
import { companyTypes, regions } from '../domain/reference'
import type { BatchRow, Field, Issue } from '../domain/types'
import { Registry } from './Registry'

type Part = {
  field: Field
  label: string
  start: number
  end: number
  expected: string
  describe: (code: string) => string
}

const cinParts: Part[] = [
  {
    field: 'listing',
    label: 'Listing status',
    start: 1,
    end: 1,
    expected: 'L or U',
    describe: (code) => (code === 'L' ? 'Listed company' : 'Unlisted company'),
  },
  {
    field: 'industry',
    label: 'Industry code',
    start: 2,
    end: 6,
    expected: 'five digits',
    describe: () => '5-digit industry code',
  },
  {
    field: 'state',
    label: 'State or region',
    start: 7,
    end: 8,
    expected: 'two letters',
    describe: (code) => regions.get(code) ?? 'Unrecognized state code',
  },
  {
    field: 'year',
    label: 'Incorporation year',
    start: 9,
    end: 12,
    expected: 'four digits',
    describe: () => 'Year of incorporation',
  },
  {
    field: 'companyType',
    label: 'Company type',
    start: 13,
    end: 15,
    expected: 'three letters',
    describe: (code) => companyTypes.get(code) ?? 'Unrecognized company type',
  },
  {
    field: 'registration',
    label: 'Registration number',
    start: 16,
    end: 21,
    expected: 'six digits',
    describe: () => '6-digit registration number',
  },
]

const llpinParts: Part[] = [
  {
    field: 'prefix',
    label: 'Prefix',
    start: 1,
    end: 3,
    expected: 'three letters',
    describe: () => 'Three-letter prefix',
  },
  {
    field: 'separator',
    label: 'Separator',
    start: 4,
    end: 4,
    expected: 'one hyphen',
    describe: () => 'Hyphen',
  },
  {
    field: 'serial',
    label: 'Serial number',
    start: 5,
    end: 8,
    expected: 'four digits',
    describe: () => '4-digit serial number',
  },
]

const joinList = new Intl.ListFormat('en', { type: 'conjunction' })

function explain(part: Part, issues: Issue[], value: string) {
  const first = issues[0]!
  if (first.code !== 'digits' && first.code !== 'letters') return first.message
  if (part.field === 'prefix' || part.field === 'serial') return first.message

  const positions = issues.map((issue) => issue.position!)
  const characters = positions.map((position) => {
    const character = value.charAt(position - 1)
    return character === ' ' ? 'space' : character
  })
  const subject = positions.length === 1 ? 'Character' : 'Characters'
  const kind = first.code === 'digits' ? 'digit' : 'letter'
  const requirement = positions.length === 1 ? `a ${kind}` : `${kind}s`
  return `${subject} ${joinList.format(characters)} at ${positions.length === 1 ? 'position' : 'positions'} ${joinList.format(positions.map(String))} must be ${requirement}. The ${part.label.toLowerCase()} must contain ${part.expected}.`
}

function CharacterBreakdown({ row }: { row: BatchRow }) {
  const value = row.normalized
  const general = row.issues.filter((issue) => issue.field === 'identifier')
  const parts = general.some((issue) => issue.code !== 'length')
    ? []
    : row.issues.some((issue) =>
          ['prefix', 'separator', 'serial'].includes(issue.field),
        )
      ? llpinParts
      : cinParts
  const limit = parts.at(-1)?.end ?? value.length
  const cards = parts.map((part) => {
    const code = value.slice(part.start - 1, part.end)
    const issues = row.issues.filter((issue) => issue.field === part.field)
    const missing = part.end - part.start + 1 - code.length
    const invalid =
      missing > 0 || issues.some((issue) => issue.severity === 'error')
    let description = part.describe(code)
    if (invalid) description = `Expected ${part.expected}`
    if (issues[0]?.code === 'year') description = issues[0].message
    if (missing) {
      const start = part.start + code.length
      description +=
        start === part.end
          ? `. Missing position ${start}.`
          : `. Missing positions ${start}–${part.end}.`
    }
    return {
      ...part,
      code,
      issues,
      invalid,
      description,
      display: code + '□'.repeat(missing),
    }
  })

  const messages = general.map((issue) => ({
    title: 'Invalid format',
    message: issue.message,
    severity: issue.severity,
  }))
  for (const card of cards) {
    const first = card.issues[0]
    if (!first) continue
    const severity = first.severity
    const title = severity === 'warning' ? 'Review' : 'Invalid'
    messages.push({
      title: `${title} ${card.label.toLowerCase()}`,
      message: explain(card, card.issues, value),
      severity,
    })
  }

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
      {cards.length > 0 && (
        <>
          <div
            className="flex flex-wrap justify-center gap-1 rounded-xl bg-tint px-2 py-3 font-mono text-base font-semibold sm:text-lg"
            dir="ltr"
          >
            {cards.map((card) => (
              <bdi
                key={card.field}
                aria-label={`${card.label}: ${card.display}`}
                className={`rounded-md px-2 py-1.5 whitespace-pre ${card.invalid ? 'bg-red-200/50 text-error' : 'bg-violet-200/50 text-primary'}`}
              >
                {card.display}
              </bdi>
            ))}
            {value.length > limit && (
              <bdi className="rounded-md bg-red-200/50 px-2 py-1.5 text-error wrap-anywhere">
                {value.slice(limit, limit + 32)}
                {value.length > limit + 32 && '…'}
              </bdi>
            )}
          </div>
          <dl className="grid gap-2 sm:grid-cols-2">
            {cards.map((card) => (
              <div
                key={card.field}
                className={`min-w-0 rounded-xl border p-3 ${card.invalid ? 'border-red-300 text-error' : 'border-line text-ink'}`}
              >
                <dt className="text-slate-600">{card.label}</dt>
                <dd className="my-1 font-mono text-lg font-semibold whitespace-pre-wrap">
                  <bdi>{card.display}</bdi>
                </dd>
                <dd className={card.invalid ? 'text-error' : 'text-slate-600'}>
                  {card.description}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <ul className="space-y-3">
        {messages.map(({ title, message, severity }) => (
          <li key={title} className="flex items-start gap-2">
            <CircleAlert
              aria-hidden="true"
              size={18}
              className={`mt-0.5 shrink-0 ${severity === 'error' ? 'text-error' : 'text-warning'}`}
            />
            <div className="min-w-0 wrap-anywhere">
              <h4
                className={`font-semibold ${severity === 'error' ? 'text-error' : 'text-warning'}`}
              >
                {title}
              </h4>
              <p className="mt-1">{message}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Details({ row }: { row: BatchRow }) {
  const data = row.details
  const fields =
    data?.kind === 'CIN'
      ? [
          ['Listing', '1', row.normalized[0], data.listing],
          ['Industry code', '2–6', data.industry, 'Business activity code'],
          [
            'State or region',
            '7–8',
            data.state.code,
            data.state.label ?? 'Unrecognized',
          ],
          [
            'Year of incorporation',
            '9–12',
            row.normalized.slice(8, 12),
            'Year the company was formed',
          ],
          [
            'Company type',
            '13–15',
            data.companyType.code,
            data.companyType.label ?? 'Unrecognized',
          ],
          [
            'Registration number',
            '16–21',
            data.registration,
            'Six-digit registration number',
          ],
        ]
      : data && [
          ['Prefix', '1–3', data.prefix, 'Three letters'],
          ['Separator', '4', '-', 'Hyphen'],
          ['Serial number', '5–8', data.serial, 'Four digits'],
        ]
  return (
    <div className="space-y-3 rounded-xl bg-tint p-4 text-sm text-slate-800">
      {data && fields && (
        <section>
          <h3 className="mb-2 font-semibold text-ink">{data.kind} breakdown</h3>
          <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map(([name, positions, code, meaning]) => (
              <div
                key={name}
                className="rounded-xl border border-line bg-white p-3"
              >
                <dt className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold text-ink">
                  {name}
                  <span className="text-xs font-normal text-muted">
                    {positions?.includes('–') ? 'Chars' : 'Char'} {positions}
                  </span>
                </dt>
                <dd className="mt-2 flex flex-wrap items-center gap-2">
                  <code className="rounded-md bg-tint px-2 py-1 font-bold text-primary">
                    {code}
                  </code>
                  <span className="min-w-0 flex-1 basis-28 text-slate-600">
                    {meaning}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {data?.kind === 'LLPIN' && (
        <p className="text-sm text-slate-600">
          Listing, state, incorporation year and company type are unavailable
          for LLPINs.
        </p>
      )}
      {!row.valid &&
        (row.diagnosis ? (
          <DiagnosisView diagnosis={row.diagnosis} issues={row.issues} />
        ) : (
          <CharacterBreakdown row={row} />
        ))}
      {row.valid && row.issues.length > 0 && (
        <ul className="space-y-1">
          {row.issues.map((issue) => (
            <li
              className={
                issue.severity === 'error' ? 'text-error' : 'text-amber-900'
              }
              key={`${issue.field}-${issue.position ?? issue.code}`}
            >
              {issue.severity === 'warning' ? 'Review — ' : 'Error — '}
              {issue.message}
            </li>
          ))}
        </ul>
      )}
      {row.valid && (
        <div className="rounded-xl border border-line bg-white px-4 [&>section]:border-0 [&_h3]:text-ink [&_[aria-live]]:rounded-lg [&_[aria-live]]:bg-tint [&_[aria-live]]:px-3 [&_[aria-live]]:py-2 [&_[aria-live]]:text-primary [&_p]:text-slate-600">
          <Registry id={row.normalized} />
        </div>
      )}
      <div>
        Original input
        <pre
          className={
            row.valid
              ? 'mt-1 max-h-28 overflow-auto rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-primary'
              : 'mt-1 max-h-28 overflow-auto rounded-md bg-white px-2 py-1 text-sm'
          }
        >
          <bdi>{row.raw}</bdi>
        </pre>
      </div>
    </div>
  )
}
