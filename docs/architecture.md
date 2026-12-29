# Proposed architecture

A static React page owns the input. One optional Vercel Function mediates sandbox access. No application database, account system or background sync.

```mermaid
flowchart TD
  A[Paste one ID per line] --> B[Check IDs in browser]
  B --> C[Pure TypeScript rules and reference tables]
  C --> D[Rows with original line, fields and issues]
  D --> E[Summary, filters and paged results]
  E --> F[Local copy or CSV]
  E --> G{Explicit Check Registry}
  G -->|Unsupported| H[Explain limits and link to MCA]
  G -->|One allowed ID| I[POST /api/registry]
  I --> J{Limits, Zod, rules, allowlist, test key}
  J -->|Denied| K[Safe status]
  J -->|Allowed| L[FileSure company GET]
  L --> M[Validate response and select fields]
  M --> K
  K --> N[Separate sandbox badge]
```

## Proposed tree and ownership

```text
src/
  app/                 composition, batch state and cancellation
  components/          input, summary, result table/cards, details
  domain/
    batch.ts           splitting, normalization and duplicate index
    cin.ts             positional checks
    llpin.ts           letter, separator and number checks
    reference.ts       dated aliases and ownership labels
    types.ts           result and issue types
  registry/            browser client and status display
  utils/               export, search and clipboard
shared/                safe registry contract and sample IDs
api/registry.ts        Vercel HTTP entry
server/                secrets, quotas, upstream client and schemas
tests/                 unit, component, server fixtures and e2e
.github/workflows/     credential-free CI
```

Domain code imports neither React nor server configuration. The browser parses batches. The server accepts only two exact normalized sample IDs. Shared files contain no secrets. The function validates a strict JSON object with one id string. Reject arrays, extra fields and invalid IDs. The response contains a status and optional validated display fields only.

Keep the raw batch in memory. Derive totals from all rows, filtered counts from matches and render one page. Key rows by batch revision and line. Editing invalidates prior results, aborts requests and ignores late completions. Coalesce repeated lookups per normalized ID within that revision.

Registry starts at **not checked**. A click leads to **unsupported**, **configuration unavailable** or **checking**. Terminal outcomes include **sandbox record found**, **record not found**, **unsupported**, **rate limited**, **request timeout**, **configuration unavailable** and **service unavailable**. Only a new user action retries. See [provider mapping](research.md). Local results remain usable in every state.

## Module 03 implementation

The [batch entry points](../src/domain/batch.ts) share normalization and routing logic. Each row uses a discriminated result defined in [types.ts](../src/domain/types.ts). The engine has no React, network, storage or registry dependencies.

## Module 06 implementation

[App](../src/App.tsx) holds the latest successful batch. [Input](../src/components/Input.tsx) validates once on submission, reports the first issue and drops the prior batch on edits. [Results](../src/components/Results.tsx) reads totals from the batch and renders a slice of 25 records. The page selector reaches any of 400 pages. Each visible row manages its own disclosure and clipboard feedback. [Details](../src/components/Details.tsx) renders untrusted strings as text. Source lines survive normalization. History lasts only for the current input.

## Module 07 implementation

[RegistryProvider](../src/components/Registry.tsx) holds one in-flight request and shares results for duplicate IDs. Valid rows outside [the sample list](../shared/registry.ts) show an explanation immediately. The browser abandons a request after eight seconds. Clearing or editing unmounts the provider.

The loopback [Vite middleware](../server/local.ts) and [Vercel function](../api/registry.ts) share a [request handler](../server/registry.ts). POST /api/registry accepts one format-valid CIN or LLPIN in a JSON field named id. The server checks the format before credentials, applies quotas and calls the fixed master data endpoint. FileSure's sandbox decides membership. The response contains a state and, on success, a name and optional status. There is no shared result store.
