import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  failures,
  samples,
  type Match,
  type Failure,
} from '../../shared/registry'

import { Button } from './Button'

const messages = {
  idle: 'Not checked.',
  checking: 'Checking…',
  unsupported:
    'Unsupported sandbox identifier. This demo accepts only the first two IDs in Try sample data.',
  missing: 'Record not found in the sandbox. This does not indicate fraud.',
  configuration:
    'Configuration unavailable. The server needs a working sandbox key and access.',
  unavailable: 'Service unavailable. Try again later.',
  timeout: 'Request timeout. Try again later.',
  limited: 'Rate limited. Wait before trying again.',
}
type Answer = Match | Failure
async function check(id: string, signal: AbortSignal): Promise<Answer> {
  try {
    const response = await fetch('/api/registry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
      signal,
      redirect: 'error',
      referrerPolicy: 'same-origin',
    })
    const data = await response.json()
    if (
      response.ok &&
      data.state === 'found' &&
      typeof data.name === 'string' &&
      data.name.trim() &&
      (data.status === undefined || typeof data.status === 'string')
    )
      return data
    return failures.includes(data.state) ? data.state : 'unavailable'
  } catch {
    return signal.aborted ? 'timeout' : 'unavailable'
  }
}

const Context = createContext<{
  answers: Record<string, Answer>
  pending: string | null
  start: (id: string) => void
} | null>(null)

export function RegistryProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [pending, setPending] = useState<string | null>(null)
  const current = useRef<AbortController | null>(null)
  useEffect(
    () => () => {
      current.current?.abort()
      current.current = null
    },
    [],
  )
  async function start(id: string) {
    if (current.current) return
    const controller = new AbortController()
    current.current = controller
    setPending(id)
    const timer = setTimeout(() => controller.abort(), 8000)
    const answer = await check(id, controller.signal)
    clearTimeout(timer)
    // Discard responses from a batch that was edited or cleared.
    if (current.current !== controller) return
    current.current = null
    setAnswers((previous) => ({ ...previous, [id]: answer }))
    setPending(null)
  }
  return (
    <Context.Provider value={{ answers, pending, start }}>
      {children}
    </Context.Provider>
  )
}

export function Registry({ id }: { id: string }) {
  const { pending, answers, start } = useContext(Context)!
  const supported = samples.some((sample) => sample === id)
  const answer = !supported
    ? 'unsupported'
    : pending === id
      ? 'checking'
      : (answers[id] ?? 'idle')
  return (
    <section className="space-y-2 border-y border-line py-3">
      <h3 className="font-semibold">FileSure sandbox</h3>
      <p>
        Test data only. For live registration, check company or LLP master data
        on the{' '}
        <a
          className="underline text-primary"
          href="https://www.mca.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          MCA website
        </a>
        .
      </p>
      <div aria-live="polite" className="font-medium wrap-anywhere">
        {typeof answer === 'string' ? (
          messages[answer]
        ) : (
          <>
            Sandbox record found · <bdi>{answer.name}</bdi>
            {answer.status && (
              <>
                {' '}
                · <bdi>{answer.status}</bdi>
              </>
            )}
          </>
        )}
      </div>
      {typeof answer === 'string' &&
        answer !== 'unsupported' &&
        answer !== 'missing' && (
          <>
            <p>
              Check Registry sends only this ID to FileSure through our server.
            </p>
            <Button
              busy={pending === id}
              disabled={pending !== null}
              onClick={() => start(id)}
            >
              Check Registry
            </Button>
          </>
        )}
    </section>
  )
}
