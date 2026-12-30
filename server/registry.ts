import { z } from 'zod'
import type { Failure, Match } from '../shared/registry.js'

const identifier = /^(?:[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}|[A-Z]{3}-\d{4})$/i
const input = z.strictObject({
  id: z
    .string()
    .regex(identifier)
    .transform((value) => value.toUpperCase()),
})
const name = z.string().trim().min(1).max(300)
const status = z.string().trim().min(1).max(80).nullish()
const meta = z.object({ requestId: z.string().min(1) })
const record = z.object({
  meta,
  data: z.object({
    cin: z.string(),
    company: name,
    masterData: z.object({
      companyData: z.object({
        CIN: z.string(),
        company: name,
        status,
        llpStatus: status,
      }),
    }),
  }),
})
const problem = z.object({
  meta,
  error: z.object({ code: z.string(), message: z.string() }),
})
const testKey = /^fsk_test_[0-9a-f]{48}$/i

function reply(value: Failure | Match, http = 200, wait?: number) {
  return Response.json(typeof value === 'string' ? { state: value } : value, {
    status: http,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      ...(wait ? { 'Retry-After': String(wait) } : {}),
    },
  })
}

// Stop reading as soon as the actual bytes exceed the limit.
async function readJson(
  message: Request | Response,
  limit: number,
): Promise<unknown> {
  const reader = message.body?.getReader()
  if (!reader) throw Error()
  let bytes = 0
  let text = ''
  const decoder = new TextDecoder('utf-8', { fatal: true })
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) return JSON.parse(text + decoder.decode())
      bytes += value.length
      if (bytes > limit) throw new RangeError()
      text += decoder.decode(value, { stream: true })
    }
  } finally {
    void reader.cancel().catch(() => {})
  }
}

async function lookup(
  id: string,
  key: string,
  pause: (seconds: number) => void,
) {
  const signal = AbortSignal.timeout(5000)
  let stage = 'fetch'
  let httpStatus: number | undefined
  let mediaType = 'unknown'
  // Keep identifiers, headers, raw exceptions and provider data out of logs.
  function unavailable(reason: string, fields?: string[]) {
    console.warn('FileSure lookup failed', {
      stage,
      httpStatus,
      mediaType,
      reason,
      fields,
    })
    return reply('unavailable', 502)
  }
  try {
    const result = await fetch('https://api.filesure.in/v1/companies/' + id, {
      headers: { 'x-api-key': key, accept: 'application/json' },
      redirect: 'manual',
      signal,
      cache: 'no-store',
    })
    httpStatus = result.status

    // Reject upstream redirects without forwarding API credentials.
    if (result.status >= 300 && result.status < 400) {
      void result.body?.cancel().catch(() => {})
      return unavailable('unexpected upstream redirect')
    }

    const type = result.headers.get('content-type')?.split(';')[0]?.trim()
    if (
      type === 'application/json' ||
      type === 'text/html' ||
      type === 'text/plain'
    )
      mediaType = type
    if (result.status === 429) {
      const raw = result.headers.get('retry-after')
      const seconds =
        raw && /^\d+$/.test(raw)
          ? Number(raw)
          : Math.ceil((Date.parse(raw ?? '') - Date.now()) / 1000)
      const delay = Number.isSafeInteger(seconds) && seconds > 0 ? seconds : 60
      pause(delay)
      return reply('limited', 429, delay)
    }
    if (result.status === 401) return reply('configuration', 503)
    stage = 'read'
    const body = await readJson(result, 2 * 1024 * 1024)
    if (result.status !== 200) {
      stage = 'provider'
      const code = problem.safeParse(body).data?.error.code
      if (result.status === 404 && code === 'NOT_FOUND')
        return reply('missing', 404)
      if (result.status === 403 && code === 'SANDBOX_ONLY')
        return reply('unsupported', 403)
      if (result.status === 403 && code === 'NO_ACCESS')
        return reply('configuration', 503)
      return unavailable('unexpected status or error format')
    }
    stage = 'validation'
    const { data } = record.parse(body)
    const details = data.masterData.companyData
    if (data.cin !== id) return unavailable('data.cin mismatch')
    if (details.CIN !== id) return unavailable('companyData.CIN mismatch')
    return reply({
      state: 'found',
      name: data.company,
      status: details.status ?? details.llpStatus ?? undefined,
    })
  } catch (error) {
    if (
      signal.aborted ||
      (error instanceof Error && error.name === 'TimeoutError')
    )
      return reply('timeout', 504)
    if (error instanceof z.ZodError)
      return unavailable(
        'invalid response',
        error.issues
          .slice(0, 8)
          .map((issue) => issue.path.join('.') + ':' + issue.code),
      )
    if (error instanceof RangeError) return unavailable('size limit exceeded')
    if (error instanceof SyntaxError) return unavailable('invalid JSON')
    if (error instanceof Error && stage === 'fetch') {
      if (/cache mode|cache field/i.test(error.message))
        return unavailable('unsupported fetch cache option')
      if (
        /invalid redirect value|unsupported redirect mode/i.test(error.message)
      )
        return unavailable('runtime rejected redirect option')
      if (/redirect/i.test(error.message))
        return unavailable('other redirect error')
      if (/DNS/i.test(error.message)) return unavailable('DNS failure')
      if (/TLS|certificate/i.test(error.message))
        return unavailable('TLS failure')
    }
    return unavailable(
      error instanceof TypeError ? 'TypeError' : 'unexpected exception',
    )
  }
}

type Quota = (request: Request) => Promise<boolean>
export function createRegistry(
  quota?: Quota,
  processLimit = 10,
  approvedSamples?: ReadonlySet<string>,
) {
  const starts: number[] = []
  let active = 0
  let pausedUntil = 0
  return async (request: Request, key?: string) => {
    if (request.method !== 'POST') return reply('unavailable', 405)
    if (request.headers.get('origin') !== new URL(request.url).origin)
      return reply('unavailable', 403)
    if (
      request.headers.get('content-type')?.split(';')[0] !== 'application/json'
    )
      return reply('unavailable', 415)
    if (Number(request.headers.get('content-length')) > 1024)
      return reply('unavailable', 413)
    let id: string
    try {
      const parsed = input.safeParse(await readJson(request, 1024))
      if (!parsed.success) return reply('unsupported', 400)
      id = parsed.data.id
      if (approvedSamples && !approvedSamples.has(id))
        return reply('unsupported', 403)
    } catch (error) {
      return reply('unavailable', error instanceof RangeError ? 413 : 400)
    }
    if (!key?.startsWith('fsk_test_') || !testKey.test(key))
      return reply('configuration', 503)
    const now = Date.now()
    while (starts.length && starts[0]! <= now - 60000) starts.shift()
    if (now < pausedUntil)
      return reply('limited', 429, Math.ceil((pausedUntil - now) / 1000))
    if (active >= 2 || starts.length >= processLimit)
      return reply('limited', 429, 60)
    active++
    starts.push(now)
    try {
      if (quota && !(await quota(request))) return reply('limited', 429, 60)
      return await lookup(id, key, (seconds) => {
        pausedUntil = Math.max(pausedUntil, Date.now() + seconds * 1000)
      })
    } catch {
      return reply('unavailable', 503)
    } finally {
      active--
    }
  }
}
