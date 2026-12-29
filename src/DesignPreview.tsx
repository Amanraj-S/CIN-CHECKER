import { useState } from 'react'
import { FileCheck2, Palette } from 'lucide-react'
import { Button } from './components/Button'

export function DesignPreview() {
  const [open, setOpen] = useState(false)
  return (
    <main className="mx-auto max-w-xl px-4 py-12 sm:py-24">
      <section className="rounded-panel border border-line bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-2 font-semibold text-primary">
          <FileCheck2 aria-hidden="true" /> CIN Checker
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">
          Design preview
        </h1>
        <p className="mt-2 mb-6 text-muted">
          Module 02 · The checker is still in development.
        </p>
        <Button
          aria-controls="palette"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Palette size={18} aria-hidden="true" /> {open ? 'Hide' : 'Show'}{' '}
          colours
        </Button>
        <div id="palette" hidden={!open} className="mt-6">
          <p className="rounded-lg bg-tint p-3 font-semibold text-primary">
            Primary purple
          </p>
          <ul className="mt-4 flex flex-wrap gap-4 font-medium">
            <li className="text-success">Success</li>
            <li className="text-warning">Warning</li>
            <li className="text-error">Error</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
