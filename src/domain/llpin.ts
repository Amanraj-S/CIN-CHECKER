import type { Decoded, Diagnosis, Issue } from './types'

export function checkLlpin(
  id: string,
  issues: Issue[],
): Decoded | Diagnosis | null {
  if (/^[A-Z]{3}-[0-9]{4}$/.test(id))
    return {
      kind: 'LLPIN',
      entity: 'LLP',
      prefix: id.slice(0, 3),
      serial: id.slice(4),
    }

  function error(
    field: Issue['field'],
    code: Issue['code'],
    message: string,
    position?: number,
  ) {
    issues.push({ field, code, severity: 'error', message, position })
  }

  // A run of hyphens is one boundary. A digit immediately after the prefix
  // starts the serial, even when the hyphen was omitted.
  const boundary = /-+/.exec(id)
  const missing = !boundary && /^[A-Z]{3}[0-9]{1,5}$/.test(id)
  const replacement = !boundary && /^[A-Z]{3}[^A-Z0-9][0-9]{4}$/.test(id)
  if (!boundary && !missing && !replacement) {
    error(
      'identifier',
      'ambiguous',
      'Check the identifier. An LLPIN uses three letters, one hyphen and four digits.',
    )
    return null
  }
  const prefix = id.slice(0, boundary?.index ?? 3)
  const separator = boundary?.[0] ?? (missing ? '' : id.charAt(3))
  const serial = id.slice(prefix.length + separator.length)
  const letters = /^[A-Z]{3}$/.test(prefix)
  const digits = /^[0-9]{4}$/.test(serial)
  const misplaced = id.includes('-', prefix.length + separator.length)

  if (separator !== '-' || misplaced) {
    let message = 'Use one hyphen (-) after the third letter, at position 4.'
    if (missing) message = 'Missing hyphen after the first three letters.'
    else if (separator.length > 1 || misplaced)
      message = 'Extra separator. Use only one hyphen after the prefix.'
    else if (!boundary)
      message = 'Incorrect separator. Use a hyphen (-) at position 4.'
    error('separator', 'separator', message, 4)
  }

  function checkField(field: 'prefix' | 'serial', text: string, start: number) {
    const isPrefix = field === 'prefix'
    const name = isPrefix ? 'Prefix' : 'Serial number'
    const size = isPrefix ? 3 : 4
    const unit = isPrefix ? 'letter' : 'digit'
    const offset = text.search(isPrefix ? /[^A-Z]/ : /[^0-9]/)
    if (offset >= 0) {
      const position = start + offset
      error(
        field,
        isPrefix ? 'letters' : 'digits',
        `${name} has an invalid character at position ${position}. Use ${isPrefix ? 'letters A–Z' : 'digits 0–9'}.`,
        position,
      )
    }
    const count = Math.abs(text.length - size)
    if (count) {
      const problem = text.length < size ? 'missing' : 'extra'
      error(
        field,
        'length',
        `${name} has ${count} ${problem} ${unit}${count === 1 ? '' : 's'}. Expected ${size} ${unit}s.`,
      )
    }
  }

  if (!letters) checkField('prefix', prefix, 1)
  if (!digits && !misplaced)
    checkField('serial', serial, prefix.length + separator.length + 1)

  const clearBoundary =
    boundary && !misplaced && (/^[A-Z]{2,4}$/.test(prefix) || digits)
  if (!clearBoundary && !missing && !replacement) return null
  return {
    kind: 'LLPIN',
    parts: { prefix, separator, serial },
    suggestion: letters && digits ? `${prefix}-${serial}` : undefined,
  }
}
