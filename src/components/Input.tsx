import { useRef, useState } from 'react'
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  ListPlus,
  LockKeyhole,
  Trash2,
} from 'lucide-react'
import { validateBatch } from '../domain/batch'
import { Button } from './Button'
import type { Batch } from '../domain/batch'

import { samples } from '../../shared/registry'
import { CsvImport } from './CsvImport'
const examples = [...samples, 'U22211PN1872PTC000006'].join('\n')
const sample = examples + '\nAAA1234'
type Feedback = { kind: 'error' | 'success' | 'warning'; message: string }

function check(
  value: string,
  onResults: (batch: Batch | null) => void,
): Feedback {
  if (!value.trim())
    return {
      kind: 'error',
      message: 'Enter at least one CIN or LLPIN to check.',
    }
  try {
    const batch = validateBatch(value)
    onResults(batch)
    const first =
      batch.rows.find((row) => !row.valid) ??
      batch.rows.find((row) => row.issues.length)
    const issue =
      first?.issues.find((item) => item.severity === 'error') ??
      first?.issues[0]
    const counts = `${batch.valid} valid, ${batch.invalid} invalid.`
    if (first && issue)
      return {
        kind: issue.severity,
        message: `${counts} Line ${first.line} — ${issue.message}`,
      }
    return { kind: 'success', message: counts }
  } catch (error) {
    return {
      kind: 'error',
      message:
        error instanceof RangeError
          ? error.message
          : 'Unable to check this list. Try a smaller batch.',
    }
  }
}

export function Input({
  onResults,
}: {
  onResults: (batch: Batch | null) => void
}) {
  const [text, setText] = useState('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const [scroll, setScroll] = useState(0)
  const firstLine = Math.floor(scroll)
  const [lines, setLines] = useState(0)
  const [mode, setMode] = useState<'paste' | 'csv'>('paste')

  function edit(value: string) {
    let count = value ? 1 : 0
    for (let i = value.indexOf('\n'); i !== -1; i = value.indexOf('\n', i + 1))
      count++
    setLines(count)
    setText(value)
    onResults(null)
    setFeedback(null)
  }

  function replace(value: string) {
    if (
      value &&
      text.trim() &&
      text !== sample &&
      !window.confirm('Replace your current list with sample data?')
    )
      return
    edit(value)
    setScroll(0)
    field.current?.focus()
    if (field.current) field.current.scrollTop = 0
  }

  return (
    <div className="mt-5 sm:mt-9">
      <div
        role="tablist"
        aria-label="Choose how to enter IDs"
        className="mb-3 grid grid-cols-2 rounded-xl border border-line bg-white p-1"
      >
        <button
          id="paste-tab"
          type="button"
          role="tab"
          aria-selected={mode === 'paste'}
          aria-controls="paste-panel"
          className={`min-h-11 rounded-lg px-3 text-sm font-semibold ${mode === 'paste' ? 'bg-primary text-white' : 'text-slate-700 hover:bg-tint'}`}
          onClick={() => {
            setMode('paste')
            onResults(null)
            setFeedback(null)
          }}
        >
          Paste IDs
        </button>
        <button
          id="csv-tab"
          type="button"
          role="tab"
          aria-selected={mode === 'csv'}
          aria-controls="csv-panel"
          className={`min-h-11 rounded-lg px-3 text-sm font-semibold ${mode === 'csv' ? 'bg-primary text-white' : 'text-slate-700 hover:bg-tint'}`}
          onClick={() => {
            setMode('csv')
            onResults(null)
            setFeedback(null)
          }}
        >
          Import CSV
        </button>
      </div>
      {mode === 'paste' ? (
        <div id="paste-panel" role="tabpanel" aria-labelledby="paste-tab">
          <form
            noValidate
            className="rounded-2xl border border-line bg-surface px-4 pt-2 pb-4 shadow-[0_4px_20px_#32165f08] sm:px-7 sm:pt-4 sm:pb-7"
            onSubmit={(event) => {
              event.preventDefault()
              const result = check(text, onResults)
              setFeedback(result)
              if (result.kind === 'error' && !text.trim())
                field.current?.focus()
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2">
              <label
                htmlFor="identifiers"
                className="text-base font-semibold tracking-tight sm:text-lg"
              >
                Enter IDs
              </label>
              <button
                type="button"
                onClick={() => replace(sample)}
                className="action text-primary"
              >
                <ListPlus aria-hidden="true" size={19} />
                Try sample data
              </button>
            </div>
            <p id="instructions" className="mb-4 text-sm text-slate-600">
              Paste one CIN or LLPIN per line.
            </p>
            <div className="overflow-hidden rounded-xl border border-[#a385aa] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <div className="editor flex">
                <div
                  aria-hidden="true"
                  className="pointer-events-none shrink-0 overflow-hidden border-r border-line bg-tint/60 py-3 text-center font-mono text-sm leading-7 whitespace-pre text-slate-600 sm:py-4"
                  style={{
                    width: `max(2.5rem, ${String(lines).length + 2}ch)`,
                  }}
                >
                  {/* Render only the visible numbers, even for a 10,000-line paste. */}
                  <div
                    style={{ transform: `translateY(${firstLine - scroll}lh)` }}
                  >
                    {Array.from(
                      {
                        length: Math.min(
                          12,
                          Math.max(0, (text ? lines : 1) - firstLine),
                        ),
                      },
                      (_, index) => firstLine + index + 1,
                    ).join('\n')}
                  </div>
                </div>
                <textarea
                  id="identifiers"
                  ref={field}
                  value={text}
                  onChange={(event) => edit(event.target.value)}
                  onPaste={(event) => {
                    const pasted = event.clipboardData.getData('text/plain')
                    // Avoid Chromium's slow multiline editing path for large pastes.
                    if (pasted.length < 8192) return
                    event.preventDefault()
                    const area = event.currentTarget
                    area.setRangeText(
                      pasted.replace(/\r\n?/g, '\n'),
                      area.selectionStart,
                      area.selectionEnd,
                      'end',
                    )
                    edit(area.value)
                  }}
                  aria-describedby="instructions privacy count feedback"
                  aria-invalid={feedback?.kind === 'error'}
                  onScroll={(event) => {
                    const area = event.currentTarget
                    const height = parseFloat(getComputedStyle(area).lineHeight)
                    setScroll(Math.max(0, area.scrollTop / height))
                  }}
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  wrap="off"
                  placeholder="Paste your IDs here…"
                  className="min-w-0 flex-1 resize-none px-2 py-3 font-mono text-base leading-7 text-ink outline-none placeholder:text-muted sm:p-4"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-3 text-sm text-slate-600 sm:px-4">
                <span id="count">
                  {lines.toLocaleString('en-US')}{' '}
                  {lines === 1 ? 'line' : 'lines'}
                </span>
                <button
                  type="button"
                  disabled={!text}
                  onClick={() => replace('')}
                  className="action"
                >
                  <Trash2 aria-hidden="true" size={16} />
                  Clear
                </button>
              </div>
            </div>
            <div id="feedback" role="status" aria-atomic="true">
              {feedback && (
                <p
                  className={`mt-4 flex items-start gap-2 text-sm font-medium ${feedback.kind === 'error' ? 'text-error' : feedback.kind === 'warning' ? 'text-warning' : 'text-success'}`}
                >
                  {feedback.kind === 'success' ? (
                    <CircleCheck
                      className="shrink-0"
                      size={18}
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleAlert
                      className="shrink-0"
                      size={18}
                      aria-hidden="true"
                    />
                  )}
                  {feedback.message}
                </p>
              )}
            </div>
            <div className="mt-4 flex flex-col-reverse items-center justify-between gap-3 sm:mt-6 sm:flex-row">
              <p
                id="privacy"
                className="flex items-center gap-2 text-sm text-slate-600"
              >
                <LockKeyhole
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-primary"
                />
                Format checks stay in your browser.
              </p>
              <Button type="submit" className="w-full sm:w-44">
                <span>Check IDs</span>
                <ArrowRight size={19} aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <div id="csv-panel" role="tabpanel" aria-labelledby="csv-tab">
          <CsvImport onResults={onResults} />
        </div>
      )}
    </div>
  )
}
