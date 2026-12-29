# Assignment coverage

Module 02 provides initial tooling evidence in [P1–P4](../TESTING.md). The preview exercises the shared button and layout at three widths. M09 and E05 still need checks on the completed application.

All rows are **planned / NOT RUN**. Paths are proposed components in the [architecture](architecture.md). Evidence below supports design only. See [test groups](../TESTING.md). Replace with execution evidence as implementation lands.

|Mandatory ID|User requirement|Component and file|Test and verification|Design evidence and limitation|
|---|---|---|---|---|
|M01|Paste mixed lists one ID per line|Batch src/domain/batch.ts|T03 compare line numbers|D01, capacity pending|
|M02|Identify valid and invalid formats|Rules src/domain/cin.ts and llpin.ts|T01 T02 fixture assertions|R1 R6, domestic scope|
|M03|Explain each error precisely|Details src/components/Details.tsx|T01 T02 T05 inspect field errors|Validation contract, ambiguity possible|
|M04|Company or LLP|Classifier src/domain/batch.ts|T02 T03 compare labels|R6, unclear rows unclassified|
|M05|Listed or unlisted where encoded|Flag src/domain/cin.ts|T01 T02 compare L/U and absent|R1, encoded only|
|M06|State where encoded|Mappings src/domain/reference.ts|T01 T02 cross-check aliases|R3 R4, partial dictionary|
|M07|Year where encoded|Year src/domain/cin.ts|T01 T02 clock boundaries|R3, plausibility only|
|M08|Company type where encoded|Ownership src/domain/reference.ts|T01 T02 compare labels|R2, newer codes pending|
|M09|Bulk mobile and desktop use|Results src/components/Results.tsx|T05 T07 viewport and timing|D07 D09, no measurements|
|M10|Public access without login|Page src/app/App.tsx and Vercel|T08 signed-out smoke|Module 14 authorization pending|

|Enhancement ID|Feature|Proposed file|Verification|Basis and limit|
|---|---|---|---|---|
|E01|Optional registry|api/registry.ts|T04 fixtures|F1, public permission unresolved|
|E02|Sample, clear, counters, privacy|src/components/Input.tsx|T05 keyboard flow|Design notes, unrendered|
|E03|Duplicates, search, filters, summary|src/components/Results.tsx|T03 T05 T07 counts|D07, limits pending|
|E04|Copy and safe CSV|src/utils/export.ts|T05 T06 round-trip|Spreadsheet behavior varies|
|E05|Security and accessibility|server/ and src/components/|T04 T05 T06 T07 audit|Controls proposed only|
