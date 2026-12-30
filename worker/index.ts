import { DurableObject } from 'cloudflare:workers'
import {
  createCloudflareRegistry,
  type SandboxSettings,
} from '../server/cloudflare-registry.js'

interface Env extends SandboxSettings {
  ASSETS: Fetcher
  SANDBOX: DurableObjectNamespace<FileSureSandbox>
}

type Start = { time: number; client: string }
const minute = 60_000

// One object coordinates all regions, including simultaneous lookups and provider backoff.
export class FileSureSandbox extends DurableObject<Env> {
  private readonly handle = createCloudflareRegistry(
    this.env,
    async (request) => {
      const address = request.headers.get('CF-Connecting-IP')
      if (!address) throw new Error('Missing client address')
      const bytes = new TextEncoder().encode(address)
      const client = await crypto.subtle.digest('SHA-256', bytes)
      const hash = Array.from(new Uint8Array(client), (n) =>
        n.toString(16).padStart(2, '0'),
      ).join('')
      const storage = this.ctx.storage
      // Durable Object input gates serialize this read/modify/write across requests.
      const starts = (await storage.get<Start[]>('starts')) ?? []
      const now = Date.now()
      const recent = starts.filter((start) => start.time > now - minute)
      if (
        recent.length >= 60 ||
        recent.filter((start) => start.client === hash).length >= 10
      )
        return false
      recent.push({ time: now, client: hash })
      await storage.setAlarm(now + minute)
      await storage.put('starts', recent)
      return true
    },
  )

  fetch(request: Request) {
    return this.handle(request)
  }

  async alarm() {
    const storage = this.ctx.storage
    const starts = await storage.get<Start[]>('starts')
    const last = starts?.at(-1)
    if (last && last.time + minute > Date.now()) {
      await storage.setAlarm(last.time + minute)
    } else {
      await storage.delete('starts')
    }
  }
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname
    if (path === '/healthz') return new Response('OK')
    if (path !== '/api/registry') return env.ASSETS.fetch(request)

    if (env.FILESURE_PUBLIC_SANDBOX_ENABLED !== 'true' || !env.FILESURE_API_KEY)
      return Response.json(
        { state: 'configuration' },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      )
    try {
      return await env.SANDBOX.getByName('filesure-sandbox').fetch(request)
    } catch {
      return Response.json(
        { state: 'unavailable' },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      )
    }
  },
} satisfies ExportedHandler<Env>
