import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { localRegistry } from './server/local.js'

export default defineConfig({
  cacheDir:
    process.env.CIN_TEST_SERVER === 'true'
      ? 'node_modules/.vite-e2e'
      : undefined,
  plugins: [
    localRegistry(),
    react(),
    tailwindcss(),
    {
      name: 'security-headers',
      configurePreviewServer(server) {
        server.middlewares.use((_request, response, next) => {
          response.setHeader(
            'Content-Security-Policy',
            "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
          )
          response.setHeader('X-Content-Type-Options', 'nosniff')
          response.setHeader(
            'Referrer-Policy',
            'strict-origin-when-cross-origin',
          )
          response.setHeader(
            'Permissions-Policy',
            'camera=(), microphone=(), geolocation=()',
          )
          response.setHeader('X-Frame-Options', 'DENY')
          next()
        })
      },
    },
  ],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: [
        'src/**/*.{ts,tsx}',
        'server/**/*.ts',
        'api/**/*.ts',
        'shared/**/*.ts',
      ],
    },
  },
})
