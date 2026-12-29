import { Readable } from 'node:stream'
import { loadEnv, type Plugin } from 'vite'
import { createRegistry } from './registry.js'

export function localRegistry(): Plugin {
  return {
    name: 'local-registry',
    configureServer(server) {
      const handle = createRegistry()
      const key = loadEnv(
        server.config.mode,
        process.cwd(),
        'FILESURE_API_KEY',
      ).FILESURE_API_KEY
      server.middlewares.use('/api/registry', async (req, res) => {
        const host = req.headers.host ?? ''
        if (
          !/^(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(host) ||
          !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(
            req.socket.remoteAddress ?? '',
          )
        ) {
          res.writeHead(403).end()
          return
        }
        try {
          const init: RequestInit & { duplex: 'half' } = {
            method: req.method,
            headers: req.headers as HeadersInit,
            body:
              req.method === 'POST'
                ? (Readable.toWeb(req) as ReadableStream<Uint8Array>)
                : undefined,
            duplex: 'half',
          }
          const result = await handle(
            new Request('http://' + host + '/api/registry', init),
            key,
          )
          res
            .writeHead(result.status, Object.fromEntries(result.headers))
            .end(await result.text())
        } catch {
          res.writeHead(400).end()
        }
      })
    },
  }
}
