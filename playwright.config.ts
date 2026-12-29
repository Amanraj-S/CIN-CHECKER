import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4174'
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL, channel: process.env.PW_CHANNEL || undefined },
  webServer: [
    {
      command:
        'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4175 --strictPort --mode e2e --bypass-lock',
      url: 'http://127.0.0.1:4175',
      env: { FILESURE_API_KEY: 'invalid', CIN_TEST_SERVER: 'true' },
    },
    {
      command:
        'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4174 --strictPort',
      url: baseURL,
    },
  ],
})
