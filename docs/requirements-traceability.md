# Assignment coverage

## Intelligent CSV Import

|Requirement|Implementation and evidence|Status / remaining review|
|---|---|---|
|Local UTF-8 CSV parse with quoted values and supported separators|[csv-import.ts](../src/domain/csv-import.ts), CSV-22–CSV-29|Run outcomes recorded in [TESTING.md](../TESTING.md#intelligent-csv-import). Physical devices remain a separate review.|
|Header and content based CIN/LLPIN column detection|[detectIdentifierColumns](../src/domain/csv-import.ts), CSV-01–CSV-19, CSV-45|Ranks are heuristics, not calibrated probabilities. Manual selection remains available.|
|Headerless and complementary columns|CSV-10–CSV-15, CSV-48; [CSV import UI](../src/components/CsvImport.tsx)|Two-column import is explicit. Mixed rows are source-tagged.|
|Shared validation and results|[validateRecords](../src/domain/batch.ts), CSV-20–CSV-21, CSV-41, CSV-46–CSV-50|Format rules are unchanged; registry remains click-only.|
|File/privacy limits and safe exports|CSV-30–CSV-35, [safe export](../src/domain/csv.ts)|Browser code receives selected local file contents only. No backend upload.|
|Responsive preview and existing input preservation|[CSV browser checks](../tests/e2e/csv-import.spec.ts), [component checks](../tests/csv-ui.test.tsx)|Results and physical device checks are recorded after execution.|

Module 06 checks [R01–R05](../TESTING.md#module-06) cover M01–M09 at the local interface. [Module 08](../TESTING.md#module-08) covers E03 and E04 across pages.

Module 05 connects [Input](../src/components/Input.tsx) to the engine. [H1–H5](../TESTING.md#module-05) cover M01, E02 and the input portion of M02, M03, M09 and E05. Complete results and device acceptance remain scheduled.

Module 04 domain checks passed on 2026-12-29. [Q1–Q6](../TESTING.md#module-04) record inputs, expectations and results.

|Requirements|Verified behavior|Evidence|Remaining review|
|---|---|---|---|
|M01 M09 E03|Mixed batches, normalized duplicates and totals at 10k and 20k|Q6 [batch](../tests/batch.test.ts)|Rendered lists, filters and device timing|
|M02 M03 M04|Format, error positions, unsupported inputs and entity boundaries|Q1 Q4 Q5 [CIN](../tests/cin.test.ts) and [LLPIN](../tests/llpin.test.ts)|Display and user guidance|
|M05 M06 M07 M08|Listing, regional labels, Indian calendar and company types|Q2 Q3 [CIN](../tests/cin.test.ts)|Historical dictionary maintenance and screen review|

Module 02 provides initial tooling evidence in [P1–P4](../TESTING.md). The preview exercises the shared button and layout at three widths. M09 and E05 still need checks on the completed application.

Module 03 implements the domain portion of M01–M08 and E03. See [V1–V5](../TESTING.md) and [engine tests](../tests/domain.test.ts). Paths below identify implementation owners and future checks.

|Mandatory ID|User requirement|Component and file|Test and verification|Design evidence and limitation|
|---|---|---|---|---|
|M01|Paste mixed lists one ID per line|src/components/Input.tsx and src/domain/batch.ts|H2 H5 T03 compare line numbers|PASS for simulated paste and local totals|
|M02|Identify valid and invalid formats|Rules src/domain/cin.ts and llpin.ts|T01 T02 fixture assertions|V1–V4 passed, domestic scope|
|M03|Explain each error precisely|Details src/components/Details.tsx|T01 T02 T05 inspect field errors|R02 R03 passed for multi-error display|
|M04|Company or LLP|Classifier src/domain/batch.ts|T02 T03 compare labels|V1 V4 passed, ambiguous rows unclassified|
|M05|Listed or unlisted where encoded|Flag src/domain/cin.ts|T01 T02 compare L/U and absent|V1 passed for L and U. V4 verifies absence|
|M06|State where encoded|Mappings src/domain/reference.ts|T01 T02 cross-check aliases|V1 V2 passed, partial dictionary|
|M07|Year where encoded|Year src/domain/cin.ts|T01 T02 clock boundaries|V1 V3 passed, plausibility only|
|M08|Company type where encoded|Ownership src/domain/reference.ts|T01 T02 compare labels|V1 V2 passed, open dictionary|
|M09|Bulk mobile and desktop use|Results src/components/Results.tsx|[Module 10](../TESTING.md#module-10)|Chromium widths and timing verified, physical devices pending|
|M10|Public access without login|[Netlify site](https://cincheck.netlify.app/) and src/App.tsx|Signed-out Chrome smoke check passed|Physical device verification pending|

|Enhancement ID|Feature|Proposed file|Verification|Basis and limit|
|---|---|---|---|---|
|E01|Optional registry|[Netlify Function](../netlify/functions/registry.mts)|[Module 07](../TESTING.md#module-07) fixtures and live sandbox checks|Both built-in samples returned records. Public display permission requires separate confirmation.|
|E02|Sample, clear, counters, privacy|src/components/Input.tsx|H1–H5|PASS in component and Chromium checks|
|E03|Duplicates, search, filters, summary|src/domain/results.ts and src/components/Results.tsx|T03 T05 T07 counts|R01 and F08 cover line references and filtered counts|
|E04|Copy and safe CSV|src/components/Results.tsx and src/domain/csv.ts|R03 T06|Copy tested with stubs, C08 covers export|
|E05|Security and accessibility|server/ and src/components/|T04 T05 T06 T07 audit|Registry guards tested locally, site-wide review pending|
