import { useRef, useState } from 'react'
import { BookOpen, Building2, FileCheck2, UsersRound, X } from 'lucide-react'
import { Input } from './components/Input'
import { limits } from './domain/batch'
import { RegistryProvider } from './components/Registry'
import { Results } from './components/Results'
import type { Batch } from './domain/batch'

const cinFields = [
  ['L', '1', 'Listing status', 'L means listed. U means unlisted.'],
  [
    '17110',
    '2–6',
    'Industry code',
    'Five digits identify the business activity.',
  ],
  ['MH', '7–8', 'State or region', 'MH means Maharashtra.'],
  [
    '1973',
    '9–12',
    'Incorporation year',
    'The company was incorporated in 1973.',
  ],
  ['PLC', '13–15', 'Company type', 'PLC means public limited company.'],
  [
    '019786',
    '16–21',
    'Registration number',
    'Six digits, including the leading zero.',
  ],
]

const llpinFields = [
  ['AAA', '1–3', 'Prefix', 'Three letters from A to Z.'],
  ['-', '4', 'Separator', 'One hyphen separates the letters and digits.'],
  ['1234', '5–8', 'Serial number', 'Four digits, including any leading zeros.'],
]

function FormatExample({
  title,
  fields,
}: {
  title: string
  fields: string[][]
}) {
  return (
    <section className="mt-5">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-2 rounded-xl border border-line bg-tint px-3 py-3">
        <code className="block text-center text-[clamp(0.875rem,4vw,1.25rem)] font-bold text-primary">
          {fields.map(([part], index) => (
            <span key={part} className={index % 2 ? 'text-ink' : undefined}>
              {part}
            </span>
          ))}
        </code>
      </div>
      <dl className="divide-y divide-line">
        {fields.map(([part, positions, label, meaning]) => (
          <div
            key={part}
            className="grid grid-cols-[4.75rem_1fr] gap-3 py-3 text-sm"
          >
            <dt className="flex flex-col items-center gap-1">
              <code className="w-full rounded-md bg-tint py-1 text-center font-bold text-primary">
                {part}
              </code>
              <span className="text-xs text-muted">
                {positions?.includes('–') ? 'Chars' : 'Char'} {positions}
              </span>
            </dt>
            <dd>
              <strong className="block font-semibold">{label}</strong>
              <span className="text-slate-600">{meaning}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Guide() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        type="button"
        className="action text-slate-700"
        onClick={() => dialog.current?.showModal()}
      >
        <BookOpen size={18} aria-hidden="true" />
        Format guide
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="guide-title"
        className="m-auto max-h-[90dvh] w-[min(94%,34rem)] rounded-2xl bg-white px-4 pb-5 text-ink shadow-xl backdrop:bg-slate-950/35 sm:px-6"
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-white py-2">
          <h2 id="guide-title" className="text-xl font-bold">
            Format guide
          </h2>
          <button
            aria-label="Close guide"
            className="action w-11 justify-center"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <FormatExample
          title="Company · CIN · 21 characters"
          fields={cinFields}
        />
        <FormatExample
          title="Partnership · LLPIN · 8 characters"
          fields={llpinFields}
        />
        <p className="text-sm text-slate-600">
          An LLPIN carries no listing, state or year information.
        </p>
        <p className="mt-5 border-t border-line pt-4 text-sm">
          Keep leading zeros. Lowercase letters and surrounding spaces are
          accepted. Blank lines are skipped. Each batch supports up to{' '}
          {limits.rows.toLocaleString('en-US')} IDs and{' '}
          {limits.characters.toLocaleString('en-US')} characters.
        </p>
      </dialog>
    </>
  )
}

export function App() {
  const [results, setResults] = useState<Batch | null>(null)
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-4 sm:min-h-18 sm:px-8">
          <div className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-xl">
            <span className="grid size-9 place-items-center rounded-[10px] bg-accent text-white">
              <FileCheck2 size={23} aria-hidden="true" />
            </span>
            CIN Checker
          </div>
          <Guide />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[900px] px-4 pt-7 pb-9 sm:px-8 sm:pt-[clamp(2.5rem,7vh,5rem)]">
        <h1 className="text-center text-[clamp(1.625rem,5vw,3rem)] leading-tight font-bold tracking-[-0.045em]">
          CIN &amp; LLPIN <span className="text-accent">Checker</span>
        </h1>
        <p className="mt-2 text-center text-[15px] text-slate-600 sm:mt-3 sm:text-lg">
          Check the format of Indian company and LLP IDs in bulk.
        </p>
        <Input onResults={setResults} />
        {results ? (
          <RegistryProvider>
            <Results batch={results} />
          </RegistryProvider>
        ) : (
          <div className="mx-auto mt-6 flex w-fit max-w-full flex-col gap-x-12 gap-y-4 text-sm text-slate-600 sm:mt-8 sm:flex-row">
            <div className="flex items-center gap-3">
              <Building2
                className="text-primary"
                aria-hidden="true"
                size={22}
              />
              <div>
                <strong className="text-ink">CIN</strong> · Company
                <code className="mt-1 block">L17110MH1973PLC019786</code>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <UsersRound
                className="text-primary"
                aria-hidden="true"
                size={22}
              />
              <div>
                <strong className="text-ink">LLPIN</strong> · Partnership
                <code className="mt-1 block">AAA-1234</code>
              </div>
            </div>
          </div>
        )}
      </main>
      <footer className="mt-auto px-5 py-5 text-center text-sm text-slate-600">
        A valid format alone does not confirm registration with the MCA.
      </footer>
    </div>
  )
}
