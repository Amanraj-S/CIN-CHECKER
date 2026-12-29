import type { Decoded, Issue } from './types'

export function checkLlpin(id: string, issues: Issue[]): Decoded | null {
  if (id.length !== 8)
    issues.push({
      field: 'identifier',
      severity: 'error',
      code: 'length',
      message: `An LLPIN needs 8 characters. Found ${id.length}.`,
    })

  const separator = id.indexOf('-')
  if (separator !== 3 || id.lastIndexOf('-') !== 3) {
    issues.push({
      field: 'separator',
      code: 'separator',
      severity: 'error',
      position: 4,
      message: 'Use one hyphen (-) after the third letter, at position 4.',
    })
  }

  // Check each side of the actual separator to avoid shifting a short prefix into the serial.
  const prefix = id.slice(0, separator < 0 ? 3 : separator)
  const serial =
    separator < 0
      ? id.slice(/^[A-Z]{3}[0-9]/.test(id) ? 3 : 4)
      : id.slice(id.lastIndexOf('-') + 1)
  if (!/^[A-Z]{3}$/.test(prefix)) {
    issues.push({
      field: 'prefix',
      code: 'letters',
      severity: 'error',
      position: 1,
      message: 'Begin the LLPIN with exactly three letters (A–Z).',
    })
  }
  if (!/^[0-9]{4}$/.test(serial)) {
    issues.push({
      field: 'serial',
      code: 'digits',
      severity: 'error',
      message: 'End the LLPIN with exactly four digits (0–9).',
    })
  }
  return issues.length ? null : { kind: 'LLPIN', entity: 'LLP', prefix, serial }
}
