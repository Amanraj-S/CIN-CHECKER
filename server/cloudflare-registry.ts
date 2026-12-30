import { samples } from '../shared/registry.js'
import { createRegistry } from './registry.js'

export type SandboxSettings = {
  FILESURE_API_KEY?: string
  FILESURE_SANDBOX_IDS?: string
  FILESURE_PUBLIC_SANDBOX_ENABLED?: string
}

export function createCloudflareRegistry(
  settings: SandboxSettings,
  quota?: (request: Request) => Promise<boolean>,
) {
  const enabled = settings.FILESURE_PUBLIC_SANDBOX_ENABLED === 'true'
  const key = enabled ? settings.FILESURE_API_KEY?.trim() : undefined
  // Additional IDs come only from the operator-reviewed sandbox list.
  const approvedSamples = new Set<string>(samples)
  for (const id of settings.FILESURE_SANDBOX_IDS?.split(',') ?? []) {
    if (id.trim()) approvedSamples.add(id.trim().toUpperCase())
  }
  const handle = createRegistry(quota, 60, approvedSamples)
  return async (request: Request) => {
    if (enabled && !quota)
      return Response.json(
        { state: 'unavailable' },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      )
    return handle(request, key)
  }
}
