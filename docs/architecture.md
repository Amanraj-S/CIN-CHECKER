# Architecture

React handles input and format checks in the browser. Netlify serves the static build and routes individual FileSure lookups to a Netlify Function.

```mermaid
flowchart TD
  A[Paste IDs] --> B[Shared local validation]
  C[Import CSV in browser] --> D[Parse and detect ID columns]
  D --> B
  B --> E[Pure TypeScript rules and reference tables]
  E --> F[Rows with source record, fields and issues]
  F --> G[Summary, filters and paged results]
  G --> H[Local copy or safe CSV]
  G --> I{Explicit Check Registry}
  I -->|Unsupported| J[Explain limits and link to MCA]
  I -->|One selected ID| K[POST /api/registry]
  K --> L{Limits, schema, format and sandbox key}
  L -->|Denied| M[Safe status]
  L -->|Allowed| N[FileSure company GET]
  N --> O[Validate response and select fields]
  O --> M
  M --> P[Separate sandbox badge]
```

## Proposed tree and ownership

```text
src/
  app/                 composition, batch state and cancellation
  components/          input, summary, result table/cards, details
  domain/
    batch.ts           splitting, normalization and duplicate index
    csv-import.ts      local quoted CSV parser, scoring, source-aware extraction
    cin.ts             positional checks
    llpin.ts           letter, separator and number checks
    reference.ts       dated aliases and ownership labels
    types.ts           result and issue types
  registry/            browser client and status display
  utils/               export, search and clipboard
shared/                safe registry contract and sample IDs
netlify/functions/registry.mts  Netlify route and rate limit
server/netlify-registry.ts     Runtime settings and public sandbox switch
server/                secrets, quotas, upstream client and schemas
tests/                 unit, component, server fixtures and e2e
.github/workflows/     credential-free CI
```

The browser parses batches. Domain code imports neither React nor server configuration. Shared files contain no secrets. The function accepts only a JSON object with a single `id` string and rejects arrays, extra fields and malformed IDs. FileSure determines which records the sandbox contains.

Keep the raw batch in memory. Derive totals from all rows, filtered counts from matches and render one page. Key rows by batch revision and line. Editing invalidates prior results, aborts requests and ignores late completions. Coalesce repeated lookups per normalized ID within that revision.

Registry starts at **not checked**. A click leads to **unsupported**, **configuration unavailable** or **checking**. Terminal outcomes include **sandbox record found**, **record not found**, **unsupported**, **rate limited**, **request timeout**, **configuration unavailable** and **service unavailable**. Only a new user action retries. See [provider mapping](research.md). Local results remain usable in every state.

## Module 03 implementation

The [batch entry points](../src/domain/batch.ts) share normalization and routing logic. Each row uses a discriminated result defined in [types.ts](../src/domain/types.ts). The engine has no React, network, storage or registry dependencies.

## Module 06 implementation

[App](../src/App.tsx) holds the latest successful batch. [Input](../src/components/Input.tsx) validates once on submission, reports the first issue and drops the prior batch on edits. [Results](../src/components/Results.tsx) reads totals from the batch and renders a slice of 25 records. The page selector reaches any of 400 pages. Each visible row manages its own disclosure and clipboard feedback. [Details](../src/components/Details.tsx) renders untrusted strings as text. Source lines survive normalization. History lasts only for the current input.

## Module 07 implementation

[RegistryProvider](../src/components/Registry.tsx) holds one in-flight request and shares results for duplicate IDs. The browser abandons a request after eight seconds. Clearing or editing unmounts the provider.

The local [Vite middleware](../server/local.ts) and deployed [Netlify Function](../netlify/functions/registry.mts) share the [registry handler](../server/registry.ts). Each `POST /api/registry` accepts one CIN or LLPIN in the JSON field `id`. The handler checks the request origin, format, sandbox key and limits before calling FileSure. The [Netlify adapter](../server/netlify-registry.ts) enables the lookup only when configured. The response contains a state and, on success, a name and optional status. There is no shared result store.
