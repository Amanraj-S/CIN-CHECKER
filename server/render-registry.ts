import { createRegistry } from './registry.js'
import { renderQuota } from './render-quota.js'

export function createRenderRegistry() {
  const enabled = process.env.FILESURE_PUBLIC_SANDBOX_ENABLED === 'true'
  const key = enabled ? process.env.FILESURE_API_KEY?.trim() : undefined
  const store = process.env.REDIS_URL
  const quota = enabled && store ? renderQuota(store) : undefined
  const handle = createRegistry(quota, 60)

  return async (request: Request) => {
    if (enabled && !quota)
      return Response.json({ state: 'unavailable' }, { status: 503 })
    return handle(request, key)
  }
}
