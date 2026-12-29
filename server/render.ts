import { createServer, type IncomingMessage } from 'node:http'
import { readFileSync, readdirSync } from 'node:fs'
import { Readable } from 'node:stream'
import { createRegistry } from './registry.js'
import { renderQuota } from './render-quota.js'

const enabled = process.env.FILESURE_PUBLIC_SANDBOX_ENABLED === 'true'
const key = enabled ? process.env.FILESURE_API_KEY?.trim() : undefined
const store = process.env.REDIS_URL
const hostname = process.env.RENDER_EXTERNAL_HOSTNAME
const origin = 'https://' + hostname
const quota = enabled && store ? renderQuota(store) : undefined
const registry = createRegistry(quota, 60)

// Only publish the Vite entry page and compiled browser assets.
const files = new Map<string, { type: string; content: Buffer }>()
files.set('/', {
  type: 'text/html; charset=utf-8',
  content: readFileSync('dist/index.html'),
})
for (const file of readdirSync('dist/assets')) {
  const type = file.endsWith('.css')
    ? 'text/css'
    : file.endsWith('.js')
      ? 'text/javascript'
      : null
  if (type)
    files.set('/assets/' + file, {
      type,
      content: readFileSync('dist/assets/' + file),
    })
}
const security = JSON.parse(readFileSync('vercel.json', 'utf8')).headers[0]
  .headers as { key: string; value: string }[]

async function check(req: IncomingMessage) {
  if (
    !hostname ||
    req.headers.host !== hostname ||
    req.headers.origin !== origin
  )
    return Response.json({ state: 'unavailable' }, { status: 403 })
  const init: RequestInit & { duplex: 'half' } = {
    method: req.method,
    headers: {
      origin,
      'content-type': req.headers['content-type'] ?? '',
      'content-length': req.headers['content-length'] ?? '',
      'x-forwarded-for': req.headers['x-forwarded-for']?.toString() ?? '',
    },
    body:
      req.method === 'POST'
        ? (Readable.toWeb(req) as ReadableStream<Uint8Array>)
        : undefined,
    duplex: 'half',
  }
  // The format checker remains available if the shared quota service is down.
  if (enabled && !quota)
    return Response.json({ state: 'unavailable' }, { status: 503 })
  return registry(new Request(origin + '/api/registry', init), key)
}

const server = createServer(async (req, res) => {
  for (const { key, value } of security) res.setHeader(key, value)
  res.setHeader('Cache-Control', 'no-store')
  const path = req.url?.split('?')[0] ?? ''
  if (path === '/api/registry') {
    try {
      const response = await check(req)
      const body = await response.text()
      res
        .writeHead(response.status, Object.fromEntries(response.headers))
        .end(body)
    } catch {
      res
        .writeHead(503, { 'Content-Type': 'application/json' })
        .end('{"state":"unavailable"}')
    }
    return
  }
  if (req.method !== 'GET' && req.method !== 'HEAD')
    return res.writeHead(405).end()
  if (path === '/healthz') return res.writeHead(200).end('OK')
  const file = files.get(path === '/index.html' ? '/' : path)
  if (!file) return res.writeHead(404).end()
  if (path.startsWith('/assets/'))
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  res.writeHead(200, { 'Content-Type': file.type }).end(file.content)
})

server.requestTimeout = 15000
server.listen(Number(process.env.PORT ?? 10000), '0.0.0.0')
