import { createNetlifyRegistry } from '../../server/netlify-registry.js'

const handle = createNetlifyRegistry({
  FILESURE_API_KEY: process.env.FILESURE_API_KEY,
  FILESURE_SANDBOX_IDS: process.env.FILESURE_SANDBOX_IDS,
  FILESURE_PUBLIC_SANDBOX_ENABLED: process.env.FILESURE_PUBLIC_SANDBOX_ENABLED,
})

export default async (request: Request) => handle(request)

export const config = {
  path: '/api/registry',
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'] as const,
  },
}
