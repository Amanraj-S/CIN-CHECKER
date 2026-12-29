import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { localRegistry } from './server/local.js'

export default defineConfig({
  cacheDir:
    process.env.CIN_TEST_SERVER === 'true'
      ? 'node_modules/.vite-e2e'
      : undefined,
  plugins: [localRegistry(), react(), tailwindcss()],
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
