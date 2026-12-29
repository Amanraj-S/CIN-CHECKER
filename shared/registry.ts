export const samples = ['U74999HR2015FTC056386', 'AAB-8737'] as const
export const failures = [
  'unsupported',
  'missing',
  'unavailable',
  'timeout',
  'limited',
  'configuration',
] as const
export type Failure = (typeof failures)[number]
export type Match = { state: 'found'; name: string; status?: string }
