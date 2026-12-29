import { useRef, useState } from 'react'
import { BookOpen, Building2, FileCheck2, UsersRound, X } from 'lucide-react'
import { Input } from './components/Input'
import { limits } from './domain/batch'
import { RegistryProvider } from './components/Registry'
import { Results } from './components/Results'
import type { Batch } from './domain/batch'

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
        className="m-auto w-[min(90%,30rem)] rounded-2xl p-6 text-ink shadow-xl backdrop:bg-slate-950/35"
      >
        <div className="flex items-center justify-between">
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
        <h3 className="mt-4 font-semibold">Company · CIN</h3>
        <code className="text-primary break-all">L17110MH1973PLC019786</code>
        <p className="mt-2 text-slate-600">
          A Corporate Identity Number has 21 characters. In order, look for L or
          U, five industry digits, two state letters, a four-digit year, three
          company type letters and six registration digits.
        </p>
        <h3 className="mt-5 font-semibold">Partnership · LLPIN</h3>
        <code className="text-primary">AAA-1234</code>
        <p className="mt-2 text-slate-600">
          A Limited Liability Partnership Identification Number uses three
          letters, a hyphen and four digits. It carries no listing, state or
          year information.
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
            <span className="grid size-9 place-items-center rounded-[10px] bg-primary text-white">
              <FileCheck2 size={23} aria-hidden="true" />
            </span>
            CIN Checker
          </div>
          <Guide />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[900px] px-4 pt-7 pb-9 sm:px-8 sm:pt-[clamp(2.5rem,7vh,5rem)]">
        <h1 className="text-center text-[clamp(1.625rem,5vw,3rem)] leading-tight font-bold tracking-[-0.045em]">
          CIN &amp; LLPIN <span className="text-primary">Checker</span>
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
