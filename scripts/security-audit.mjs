import { readdir, readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { Buffer } from 'node:buffer'
import { stdout } from 'node:process'

const directory = 'dist/assets'
const names = await readdir(directory)
const assets = names.filter((name) => /\.(?:js|css)$/.test(name))
const files = await Promise.all(
  assets.map(async (name) => {
    const path = join(directory, name)
    return {
      name,
      content: await readFile(path, 'utf8'),
      size: (await stat(path)).size,
    }
  }),
)
const unsafe = files.flatMap(({ name, content }) =>
  /FILESURE_API_KEY|FILESURE_PUBLIC_SANDBOX_ENABLED|fsk_(?:test|live)_/i.test(
    content,
  )
    ? [name]
    : [],
)
if (unsafe.length)
  throw Error('Server credential markers found in: ' + unsafe.join(', '))
const total = files.reduce((size, file) => size + file.size, 0)
const gzipBudget = 100 * 1024
const { gzipSync } = await import('node:zlib')
const gzipSize = gzipSync(
  Buffer.concat(files.map(({ content }) => Buffer.from(content))),
).byteLength
if (gzipSize > gzipBudget)
  throw Error(
    `Compressed JavaScript and CSS exceed the 100 KiB budget: ${gzipSize}`,
  )
stdout.write(
  `Security asset scan passed. ${assets.length} assets, ${total} raw bytes, ${gzipSize} compressed bytes. No server credential markers found.\n`,
)
