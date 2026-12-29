# Engineering decisions

## Intelligent CSV Import

|Problem and alternatives|Choice and benefit|Cost and follow-through|
|---|---|---|
|CSV dependency unavailable in the locked offline workspace|Use a small pure TypeScript state-machine parser. It handles quoted fields and multiline records, and rejects malformed quoting without interpreting formulas.|Keep parser fixtures broad and replace it with a maintained package only when dependency access and review are available.|
|Header-only or content-only matching|Score recognized header hints together with exact and near CIN/LLPIN shapes. Content remains the deciding evidence for generic and unknown headers.|Scores are explainable ranks, not probabilities. Keep close candidates manual and review false selections from real files.|
|Separate CIN and LLPIN columns|Offer a two-column selection only when their headers and contents support complementary identifier families.|The user must opt in. Limit the resulting combined IDs to the existing 10,000-row batch ceiling.|
|CSV line numbers and empty cells|Use logical CSV record numbers and preserve missing values in populated rows through the existing validation function.|They are not physical file line numbers when quoted cells contain line breaks. |

The score is `header points + exact share × 60 + up to 30 points for exact values + up to 8 for near-shaped values`. Strong means at least two exact values, at least 60% exact among non-empty values and score ≥60. Possible evidence is displayed but is never auto-selected. Strong candidates within 12 score points remain ambiguous. A CIN/LLPIN pair can be offered when the opposite family is supported by its header and at least one exact value; the user still checks the combined-import option. Previous/Current labels always require manual selection when both contain identifier evidence.

## Module 10

Use a lowercase ASCII check before replacing letter runs. Most sample IDs arrive in uppercase. Keep the ASCII conversion rule for mixed input to avoid folding lookalike characters. Browser p95 stayed within the batch budget. Retain synchronous parsing, the existing duplicate map and the 25-row page size. The registry already bounds upstream requests at five seconds and aborts stale browser requests.

Show keyboard focus on the Results heading. Give mobile actions a full grid row, use 16px filter inputs on phones and wrap page controls where space runs out.

## Module 08

Compute duplicate references from the whole batch before filtering. This keeps every repeat tied to its original line. Use one list for the match count, pagination and CSV so the download includes matches on later pages. Keep summary totals batch-wide.

Generate the UTF-8 CSV on demand in the browser. Quote every field, double embedded quotes and prefix risky cell starts with an apostrophe. Keep all digits in the file and document spreadsheet import settings for numeric text.

## Module 07 · 2026-12-29

Use FileSure’s documented free examples for an optional demonstration. A government snapshot cannot prove current standing and the sandbox cannot check arbitrary IDs. Keep format results independent. One published sample per family limits exposure and avoids a discovery request. A new sample requires deliberate review of the public contract.

Share one handler across local development and the [Vercel Web handler](https://vercel.com/docs/functions/functions-api-reference). The local path needs only a test key. Public operation requires independent permission and shared quotas. Accept only explicit NOT_FOUND on a validated 404 as absence. Discard unrelated fields and provider messages.

## Module 06 · 2026-12-29

|ID|Problem and alternatives|Choice and benefit|Cost and follow-through|Basis|
|---|---|---|---|---|
|D22|Revisit the provisional 20k ceiling|Accepted the owner's 10,000 nonblank row limit. The guide and parser read one constant|Larger pastes require splitting. Supersedes D15 row limit|R04 R05|
|D23|Render a whole batch or page it|Accepted a 25-row table with mobile card styling. Every page remains directly accessible|Users navigate for later records. Disclosure state is local to each page|R04 R05|
|D24|Copy raw or normalized values|Accepted normalized copy with original input in Details. Clipboard rejection opens Details|Clipboard permission and manual selection vary by browser|R03|

## Module 05 · 2026-12-29

|ID|Problem and alternatives|Choice and benefit|Cost and follow-through|Basis|
|---|---|---|---|---|
|D19|Automatic checks or explicit submission|Accepted local submission with totals and a first issue. Edits discard stale feedback|Full row inspection follows in Module 06|H1–H3|
|D20|Render every number or a visible window|Accepted a 12-line moving gutter and a fixed-height textarea with horizontal scrolling inside the field|Keep both line heights aligned when changing typography|H4–H5|
|D21|Browser editing or range replacement for large pastes|Accepted plain-text range replacement at 8,192 UTF-16 units as a provisional threshold after B03. Preserves surrounding text|Native undo may differ. Verify real clipboard behavior on additional devices|B03, H5|

## Module 04 · 2026-12-29

|ID|Problem and alternatives|Choice and benefit|Cost and follow-through|Basis|
|---|---|---|---|---|
|D17|A 21-character value starts like an LLPIN|Accepted CIN field checks before prefix routing at that length. Users see independent field errors when the tail is aligned|An LLPIN padded to 21 characters can receive CIN guidance. Invalid rows keep null details|B02, Q1|
|D18|Use the implementation tables or independent expected labels in regression tests|Accepted fixed examples from the research register to catch accidental mapping changes|Review fixtures when new records change a label|R2–R4, R9–R12, Q2|

## Module 03 · 2026-12-29

|ID|Problem and alternatives|Choice and benefit|Cost and follow-through|Basis|
|---|---|---|---|---|
|D13|Whole-string pass/fail or field diagnostics|Accepted positional checks and a typed success/failure result. Independent errors can appear together|A shifted CIN gets length guidance first. Only successful rows expose details|R1, R6, V2|
|D14|Fixed dictionary or open-ended evidence|Accepted nullable labels and warnings on unknown well-shaped codes. Keep the source pair and leading zeros|Refresh records and clarify ambiguous labels. SK still needs primary corroboration|R9–R12, V1–V2|
|D15|Unlimited paste or an explicit budget|Accepted 20k nonblank rows and 2M UTF-16 units. Lazy line iteration and a Map preserve first occurrences|Overflow rejects the whole paste. Confirm device memory limits in Module 10|V5 and local parser measurements|
|D16|System year per row or one Indian year per batch|Accepted a single Kolkata calendar year and injectable test year for deterministic rollovers|Depends on the host clock. Treat year plausibility as an application rule|R3 and V3|

## Module 02 · 2026-12-29

|ID|Problem and alternatives|Choice and benefit|Cost and follow-through|Basis|
|---|---|---|---|---|
|D10|Shared tokens or repeated colour literals|Accepted Tailwind theme variables and a native button to share keyboard behavior and visual states|Verify generated CSS and contrast on each real surface|Design notes and Playwright preview|
|D11|Floating dependencies or locked installs|Accepted exact versions and npm ci with scripts disabled for reproducible builds and fewer install-time side effects|Review upgrades and recheck native bindings on Linux|package-lock.json and Module 02 build|
|D12|Browser checks on dev server or production build|Accepted production preview to catch missing generated styles|Build before running Playwright|tests/e2e/design.spec.ts|

D01–D09 recorded 2026-12-29. Status for each is accepted for planning, implementation pending. Evidence includes the owner brief and [research IDs](docs/research.md).

|ID|Problem and alternatives|Choice and benefit|Cost and follow-through|Basis|
|---|---|---|---|---|
|D01|Bulk validation online or local|Browser rules keep lists private and work during outages|Ship mappings and maintain them|Brief §§4,7|
|D02|Snapshot database or sandbox lookup|Use FileSure test samples only, avoid stale registry claims|Limited coverage, offer MCA link|R5, F1|
|D03|One verdict or independent statuses|Separate format and lookup so outage cannot invalidate syntax|Extra UI state and reset tests|R8, F1|
|D04|Plain JS or typed components|React and strict TS model alternative row states and reuse mobile details|Build tooling, keep runtime schemas too|Brief §6|
|D05|Direct API or server boundary|Vercel Function isolates key and constrains outbound requests|Cold starts and shared quotas require testing|F1, brief §10|
|D06|Closed modern list or dated evidence|Warn on unknown well-shaped codes to retain historic rows|More manual checks, curate aliases|R2–R4|
|D07|Render all or paginate|Map and pagination bound visible DOM and retain first line|Memory grows with input, benchmark before workers|Brief §11|
|D08|Automatic retries or explicit retry|Abort stale calls and require a click to retry to limit traffic|Explain cooldowns and configuration failures|F1|
|D09|Wide grid everywhere or adaptive rows|Shared data with table and phone cards preserves readability|Test equivalent content and keyboard paths twice|Brief §§5,12|
