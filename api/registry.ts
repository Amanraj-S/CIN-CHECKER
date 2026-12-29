import { checkRateLimit } from '@vercel/firewall'
import { createRegistry } from '../server/registry.js'

const handle = createRegistry(async (request) => {
  for (const [rule, rateLimitKey] of [
    ['cin-client', undefined],
    ['cin-shared', 'sandbox'],
  ] as const) {
    const result = await checkRateLimit(rule, {
      request,
      rateLimitKey,
      timeout: 800,
    })
    if (result.error || typeof result.rateLimited !== 'boolean') throw Error()
    if (result.rateLimited) return false
  }
  return true
})

export default {
  fetch(request: Request) {
    const enabled = process.env.FILESURE_PUBLIC_SANDBOX_ENABLED === 'true'
    return handle(request, enabled ? process.env.FILESURE_API_KEY : undefined)
  },
}
