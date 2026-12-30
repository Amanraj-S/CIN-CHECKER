import { createRegistry } from './registry.js'

export type SandboxSettings = {
  FILESURE_API_KEY?: string
  FILESURE_PUBLIC_SANDBOX_ENABLED?: string
}

export function createNetlifyRegistry(
  settings: SandboxSettings,
  quota?: (request: Request) => Promise<boolean>,
) {
  const enabled = settings.FILESURE_PUBLIC_SANDBOX_ENABLED === 'true'
  const key = enabled ? settings.FILESURE_API_KEY?.trim() : undefined
  // Forward any format-valid ID so FileSure determines sandbox coverage.
  const handle = createRegistry(quota, 60)
  return (request: Request) => handle(request, key)
}
