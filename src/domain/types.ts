export type Field =
  | 'identifier'
  | 'listing'
  | 'industry'
  | 'state'
  | 'year'
  | 'companyType'
  | 'registration'
  | 'prefix'
  | 'separator'
  | 'serial'

export type Issue = {
  field: Field
  code:
    | 'empty'
    | 'unsupported'
    | 'ambiguous'
    | 'length'
    | 'letters'
    | 'digits'
    | 'listing'
    | 'year'
    | 'unknown'
    | 'separator'
  severity: 'error' | 'warning'
  message: string
  position?: number
}

type Label = { code: string; label: string | null }

export type Decoded =
  | {
      kind: 'CIN'
      entity: 'Company'
      listing: 'Listed' | 'Unlisted'
      industry: string
      state: Label
      year: number
      companyType: Label
      registration: string
    }
  | { kind: 'LLPIN'; entity: 'LLP'; prefix: string; serial: string }

export type Result = { raw: string; normalized: string; issues: Issue[] } & (
  { valid: true; details: Decoded } | { valid: false; details: null }
)
export type BatchRow = Result & { line: number; duplicateOf: number | null }
