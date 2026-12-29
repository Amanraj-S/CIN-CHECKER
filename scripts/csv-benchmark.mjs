/* global console, window, performance, process */
import { build } from 'vite'
import { chromium } from 'playwright'

const bundle = await build({
  configFile: false,
  logLevel: 'silent',
  build: {
    write: false,
    lib: { entry: 'src/domain/csv-import.ts', formats: ['es'] },
  },
})
const chunk = bundle[0].output.find((item) => item.type === 'chunk')
if (!chunk) throw Error('CSV utilities did not build.')

const browser = await chromium.launch({ channel: 'chrome' })
try {
  console.log('Chrome', browser.version(), 'Node', process.version)
  const page = await browser.newPage()
  await page.route('http://csv-bench.local/**', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: chunk.code,
    }),
  )
  await page.goto('http://csv-bench.local/')
  await page.evaluate(async () => {
    Object.assign(window, await import('/'))
  })
  for (const count of [100, 1000, 10000]) {
    for (const distinct of [count, 10]) {
      const csv = await page.evaluate(
        ({ count, distinct }) => {
          const lines = ['S.No,Company Name,Registration ID,City,Status']
          for (let index = 0; index < count; index++) {
            const number = index % distinct
            const serial = String(number).padStart(6, '0')
            const kind = number % 4
            const id =
              kind === 1
                ? 'AAA-' + serial.slice(-4)
                : kind === 2
                  ? 'INVALID' + serial
                  : 'U00001MH2000PTC' + serial
            lines.push(
              `${index + 1},Illustrative Company ${index},${id},Mumbai,Unlisted`,
            )
          }
          return lines.join('\r\n')
        },
        { count, distinct },
      )
      const observation = await page.evaluate(
        ({ csv, count, distinct }) => {
          const times = []
          let final
          for (let iteration = 0; iteration < 24; iteration++) {
            const start = performance.now()
            const parsed = window.parseCsv(csv)
            const detection = window.detectIdentifierColumns(
              parsed.records.slice(1),
              parsed.records[0],
            )
            if (detection.selected !== 2)
              throw Error('ID column detection failed')
            final = window.extractCsvBatch(
              parsed.records,
              parsed.records[0],
              [detection.selected],
              true,
            )
            const duration = performance.now() - start
            if (iteration >= 4) times.push(duration)
            if (final.total !== count || final.duplicates !== count - distinct)
              throw Error('Imported record totals failed')
          }
          times.sort((a, b) => a - b)
          return {
            median: Number(((times[9] + times[10]) / 2).toFixed(2)),
            p95: Number(times[18].toFixed(2)),
            max: Number(times[19].toFixed(2)),
          }
        },
        { csv, count, distinct },
      )
      console.log(`${count} records, ${distinct} distinct IDs`, observation)
    }
  }
} finally {
  await browser.close()
}
