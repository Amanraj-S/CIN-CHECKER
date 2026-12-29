// @vitest-environment node
import { afterEach, expect, it, vi } from 'vitest'
import { createRegistry } from '../server/registry'
import { createRenderRegistry } from '../server/render-registry'
import { renderQuota } from '../server/render-quota'
import { samples } from '../shared/registry'

vi.mock('../server/render-quota', () => ({ renderQuota: vi.fn() }))
// Synthetic fixtures only. No request leaves the test process.
const key = 'fsk_test_' + 'a'.repeat(48)
const meta = { requestId: 'test' }
function fixture(id: string) {
  return {
    data: {
      cin: id,
      company: 'Fixture',
      masterData: {
        companyData: {
          CIN: id,
          company: 'Fixture',
          llpStatus: 'Active',
          private: 'discard',
        },
      },
    },
    meta,
  }
}
function request(
  body = JSON.stringify({ id: samples[0] }),
  origin = 'https://example.test',
  type = 'application/json',
) {
  return new Request('https://example.test/api/registry', {
    method: 'POST',
    body,
    headers: { origin, 'Content-Type': type },
  })
}
const send = vi.fn<typeof fetch>()
function setup() {
  vi.stubGlobal('fetch', send)
  return createRegistry()
}
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.resetAllMocks()
})

it.each(samples)('returns only selected fields for %s', async (id) => {
  const handle = setup()
  send.mockResolvedValue(Response.json(fixture(id)))
  const result = await handle(request(JSON.stringify({ id })), key)
  expect(result.headers.get('cache-control')).toBe('no-store')
  expect(await result.json()).toEqual({
    state: 'found',
    name: 'Fixture',
    status: 'Active',
  })
  expect(send).toHaveBeenCalledWith(
    'https://api.filesure.in/v1/companies/' + id,
    expect.objectContaining({
      headers: expect.objectContaining({ 'x-api-key': key }),
      redirect: 'error',
      signal: expect.any(AbortSignal),
    }),
  )
})
it('rejects malformed, oversized, cross-origin, extra and unsupported input', async () => {
  const handle = setup()
  for (const [req, status] of [
    [new Request('https://example.test'), 405],
    [request('{'), 400],
    [request(' '.repeat(1025)), 413],
    [request(undefined, 'https://other.test'), 403],
    [request(undefined, undefined, 'text/plain'), 415],
    [request(JSON.stringify({ id: samples[0], extra: true })), 400],
    [request('{"id":"AAA1234"}'), 400],
  ] as const)
    expect((await handle(req, key)).status).toBe(status)
  expect(send).not.toHaveBeenCalled()
})
it('blocks missing, malformed and live keys before transport', async () => {
  const handle = setup()
  for (const invalid of [
    undefined,
    'bad',
    'fsk_test_',
    'fsk_test_' + 'a'.repeat(47),
    'fsk_test_' + 'a'.repeat(47) + 'g',
    key.replace('test', 'live'),
  ]) {
    expect(await (await handle(request(), invalid)).json()).toEqual({
      state: 'configuration',
    })
  }
  expect(send).not.toHaveBeenCalled()
})
it('completes the public endpoint flow with a sandbox key and valid provider fixture', async () => {
  setup()
  vi.stubEnv('FILESURE_API_KEY', key)
  vi.stubEnv('FILESURE_PUBLIC_SANDBOX_ENABLED', 'true')
  vi.stubEnv('REDIS_URL', 'redis://fixture')
  vi.mocked(renderQuota).mockReturnValue(async () => true)
  send.mockResolvedValue(Response.json(fixture(samples[0])))

  const response = await createRenderRegistry()(request())

  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({
    state: 'found',
    name: 'Fixture',
    status: 'Active',
  })
  expect(send).toHaveBeenCalledWith(
    `https://api.filesure.in/v1/companies/${samples[0]}`,
    expect.objectContaining({
      headers: expect.objectContaining({ 'x-api-key': key }),
      redirect: 'error',
    }),
  )
})
it('checks any valid CIN from the supplied sandbox list', async () => {
  const handle = setup()
  const id = 'U74110KA2016PTC120161'
  send.mockResolvedValue(Response.json(fixture(id)))
  const response = await handle(request(JSON.stringify({ id })), key)
  expect(response.status).toBe(200)
  expect(await response.json()).toMatchObject({
    state: 'found',
    name: 'Fixture',
  })
  expect(send).toHaveBeenCalledWith(
    `https://api.filesure.in/v1/companies/${id}`,
    expect.anything(),
  )
})
it.each([
  [401, 'INVALID_KEY', 'configuration'],
  [403, 'NO_ACCESS', 'configuration'],
  [403, 'SANDBOX_ONLY', 'unsupported'],
  [404, 'NOT_FOUND', 'missing'],
  [404, 'OTHER', 'unavailable'],
  [500, 'NOT_FOUND', 'unavailable'],
] as const)('maps %s %s safely', async (status, code, state) => {
  const handle = setup()
  send.mockResolvedValue(
    Response.json({ error: { code, message: 'private' }, meta }, { status }),
  )
  expect(await (await handle(request(), key)).json()).toEqual({ state })
})
it('rejects broken, oversized, incomplete and mismatched responses', async () => {
  const handle = setup()
  for (const response of [
    new Response('bad'),
    new Response(' '.repeat(2097153)),
    Response.json({ meta, data: {} }),
    Response.json(fixture(samples[1])),
  ]) {
    send.mockResolvedValue(response)
    expect(await (await handle(request(), key)).json()).toEqual({
      state: 'unavailable',
    })
  }
})
it('sanitizes network failures and timeouts', async () => {
  const handle = setup()
  send
    .mockRejectedValueOnce(Error('private'))
    .mockRejectedValueOnce(new DOMException('private', 'TimeoutError'))
  expect((await handle(request(), key)).status).toBe(502)
  expect((await handle(request(), key)).status).toBe(504)
})
it('honors provider backoff', async () => {
  const handle = setup()
  send.mockResolvedValue(
    new Response(null, { status: 429, headers: { 'Retry-After': '120' } }),
  )
  expect((await handle(request(), key)).headers.get('retry-after')).toBe('120')
  expect((await handle(request(), key)).status).toBe(429)
  expect(send).toHaveBeenCalledTimes(1)
})
it('bounds simultaneous and rolling requests', async () => {
  const handle = setup()
  let release!: (r: Response) => void
  const waiting = new Promise<Response>((resolve) => {
    release = resolve
  })
  send.mockReturnValue(waiting)
  const first = handle(request(), key)
  const second = handle(request(), key)
  await vi.waitFor(() => expect(send).toHaveBeenCalledTimes(2))
  expect((await handle(request(), key)).status).toBe(429)
  release(new Response(null, { status: 401 }))
  await Promise.all([first, second])
  for (let i = 0; i < 8; i++) await handle(request(), key)
  expect((await handle(request(), key)).status).toBe(429)
  expect(send).toHaveBeenCalledTimes(10)
})
it('blocks public access by default and fails closed on missing or exceeded rules', async () => {
  setup()
  vi.stubEnv('FILESURE_API_KEY', key)
  vi.stubEnv('FILESURE_PUBLIC_SANDBOX_ENABLED', 'false')
  expect((await createRenderRegistry()(request())).status).toBe(503)
  vi.stubEnv('FILESURE_PUBLIC_SANDBOX_ENABLED', 'true')
  vi.stubEnv('REDIS_URL', '')
  expect((await createRenderRegistry()(request())).status).toBe(503)
  vi.stubEnv('REDIS_URL', 'redis://fixture')
  vi.mocked(renderQuota).mockReturnValue(
    vi
      .fn<ReturnType<typeof renderQuota>>()
      .mockRejectedValueOnce(new Error('Store offline'))
      .mockResolvedValueOnce(false),
  )
  const handle = createRenderRegistry()
  expect((await handle(request())).status).toBe(503)
  expect((await handle(request())).status).toBe(429)
  expect(send).not.toHaveBeenCalled()
})
