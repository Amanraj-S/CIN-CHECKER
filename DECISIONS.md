# Engineering decisions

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
