import { createHash, randomUUID } from 'node:crypto'
import { isIP } from 'node:net'
import { createClient } from 'redis'

// Atomically check both rolling windows before recording an upstream request.
const quotaScript = `
local t = redis.call('TIME')
local now = t[1] * 1000 + math.floor(t[2] / 1000)
for i, key in ipairs(KEYS) do
  redis.call('ZREMRANGEBYSCORE', key, '-inf', now - 60000)
  if redis.call('ZCARD', key) >= tonumber(ARGV[i]) then return 0 end
end
for _, key in ipairs(KEYS) do
  redis.call('ZADD', key, now, ARGV[3])
  redis.call('EXPIRE', key, 60)
end
return 1
`

export function renderQuota(url: string) {
  const client = createClient({
    url,
    disableOfflineQueue: true,
    socket: { connectTimeout: 2000 },
  })
  client.on('error', () => console.error('Registry quota store unavailable'))
  void client.connect().catch(() => console.error('Quota connection failed'))

  return async (request: Request) => {
    // Trust only the final address appended by the Render reverse proxy.
    const ip = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim()
    if (!ip || !isIP(ip) || !client.isReady) throw Error('Quota unavailable')
    const hash = createHash('sha256').update(ip).digest('hex')
    const result = await client
      .withAbortSignal(AbortSignal.timeout(1000))
      .eval(quotaScript, {
        keys: ['cin:client:' + hash, 'cin:shared'],
        arguments: ['10', '60', randomUUID()],
      })
    if (result !== 0 && result !== 1) throw Error('Unexpected quota result')
    return result === 1
  }
}
