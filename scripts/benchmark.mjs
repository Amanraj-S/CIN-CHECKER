/* global console, URL, window, performance */
import { build } from 'vite'
import { chromium } from 'playwright'

// Use the production minifier and keep the benchmark out of the app bundle.
const bundle = await build({
  configFile: false,
  logLevel: 'silent',
  build: {
    write: false,
    lib: {
      entry: {
        batch: 'src/domain/batch.ts',
        results: 'src/domain/results.ts',
        csv: 'src/domain/csv.ts',
      },
      formats: ['es'],
    },
  },
})
const browser = await chromium.launch()
try {
  console.log(browser.version())
  const page = await browser.newPage()
  page.on('console', (message) => console.log(message.text()))
  await page.route('http://bench.local/**', (route) => {
    const path = new URL(route.request().url()).pathname
    const file = bundle[0].output.find((chunk) => '/' + chunk.fileName === path)
    return file?.type === 'chunk'
      ? route.fulfill({
          contentType: 'application/javascript',
          body: file.code,
        })
      : route.fulfill({ contentType: 'text/html', body: '<!doctype html>' })
  })
  await page.goto('http://bench.local/')
  for (const file of bundle[0].output)
    if (file.type === 'chunk' && file.isEntry)
      await page.evaluate(async (path) => {
        Object.assign(window, await import(path))
      }, '/' + file.fileName)
  await page.evaluate(() => {
    function time(label, action) {
      const times = []
      for (let i = 0; i < 24; i++) {
        const start = performance.now()
        const result = action()
        if (i >= 4) times.push(performance.now() - start)
        if (!result) throw Error(label)
      }
      times.sort((a, b) => a - b)
      console.log(label, (times[9] + times[10]) / 2, times[18], times[19])
    }
    for (const count of [100, 1000, 10000]) {
      for (const distinct of [count, 10]) {
        const input = Array.from({ length: count }, (_, index) => {
          const n = index % distinct
          const serial = String(n).padStart(6, '0')
          return (
            ['U17110MH1973PTC', 'AAA-', 'X17A10MH1973PTC'][n % 3] +
            (n % 3 === 1 ? serial.slice(-4) : serial)
          )
        }).join('\n')
        time(count + ' rows, ' + distinct + ' IDs', () => {
          const batch = window.validateBatch(input)
          return (
            batch.total === count &&
            batch.duplicates === count - distinct &&
            batch.invalid === Math.floor(distinct / 3) * (count / distinct)
          )
        })
        if (count === 10000 && distinct === count) {
          const { rows } = window.validateBatch(input)
          time(
            'filter',
            () =>
              window.filterRows(rows, {
                ...window.defaultFilters,
                search: 'aaa-',
              }).length === 3333,
          )
          time('CSV', () => window.createCsv(rows).length)
        }
      }
    }
    time(
      'long line',
      () => window.validateBatch('x'.repeat(2000000)).invalid === 1,
    )
  })
} finally {
  await browser.close()
}
