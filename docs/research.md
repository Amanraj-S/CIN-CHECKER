# Evidence register

Reviewed 29 December 2026. A specification describes a rule. An example only establishes that a particular value occurs. Recheck moving sources before implementation.

## Indian identifiers

|ID and source|Evidence and limits|
|---|---|
|R1 [Delhi DES, ASI instructions §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24)|Six positions, listed flag, NIC-2004 reference, MH example and zero-padded registration. Survey guidance from a particular period.|
|R2 [MoSPI, ASI 2016–17 §9.3](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf#page=4)|Ownership legend including guarantee, unlimited and Section 25 codes. Historical terminology.|
|R3 [MCA registrations through 1980](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=1)|Rows 2 and 8 show 1862 and 1872, WB and PN. Rules based on a modern start year lose real cases.|
|R4 [DPIIT Annexure 4](https://www.dpiit.gov.in/static/uploads/2025/07/0d6159174c83f9e2800ad84cb30e4918.pdf)|Search U85100PN2018FTC180615 and U01110TG2019FTC133893 for Pune and Hyderabad ROC associations. An office need not identify the exact registered address.|
|R5 [MCA via OGD, ROC-wise company master data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data)|Separate CIN, state and registrar information. Snapshot through 3 Nov 2023. Use for cross-checks, never as live verification. No exhaustive join performed.|
|R6 [MCA LLPs registered in 2010](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2010.pdf#page=1) and [Kerala list](https://www.mca.gov.in/Ministry/pdf/ListLLProcKerala_11062018.pdf#page=1)|AAA-0565 and AAA-1403 support the domestic pattern. Date is separate in the first list.|
|R7 [MCA LLP Form 8 instructions](https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_LLP%20Form%20No.%208.pdf#page=7) and [INC-5](https://www.mca.gov.in/MCA21/dca/help/instructionkit/NCA/Form_INC-5_help.pdf)|Foreign LLPs have a separate FLLPIN designation. INC-5 concerns one person companies.|
|R8 [India Code, incorporation rules, INC-11](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_22_29_00008_201318_1517807327856&filename=Companies+%28Incorporation%29.pdf&type=rule#page=18)|Certificate context for incorporation. Parsing cannot issue or verify a certificate.|

Manual route via [MCA](https://www.mca.gov.in/) → MCA Services → company/LLP master data. Also [Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) and [Find LLPIN](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html). Let the user enter the number there. Availability and access requirements can change.

## F1 · FileSure sandbox contract

The [platform](https://www.filesure.in/api-platform) links to [developer documentation](https://api.filesure.in/portal/docs). The portal preloads this [public OpenAPI YAML](https://api.filesure.in/portal/openapi-public.yaml). Findings below use its authentication, sandbox identifiers, errors and CompanyMasterDataResponse sections. No authenticated calls or runtime results.

- Same API host for both modes. Server sends x-api-key with a test key (prefix fsk_test_). Live prefix fsk_live_ is billable. Reject every other mode before transport. No purchases, unlocks, updates, document fetches or automatic discovery.
- GET /v1/sandbox lists examples. The published table has 52 entities including AAB-8737 and AAD-7466. Start with only U74999HR2015FTC056386 and AAB-8737 after rechecking membership. Neither assignment example appears in that table. An example elsewhere in the specification does not confer sandbox access.
- Only proposed outbound request is GET https://api.filesure.in/v1/companies/{cin} with one allowlisted path segment, no body. Route detects CIN, LLPIN or foreign company ID. Exclude the latter. Other documented reads include company status, filings and extractions, all unnecessary here.
- Success JSON has data and meta. Check meta.requestId and data.cin against the request context (match the identifier, retain request ID only for diagnostics). Inspect data.masterData.companyData, which may be null. Validate the CIN and LLP variants separately before displaying minimal fields. Ignore director and charge arrays. Null or mismatched data cannot establish absence.
- Errors contain error.code, error.message and meta. Map 403 SANDBOX_ONLY to unsupported, 404 NOT_FOUND on this route alone to absent from FileSure, 401 invalid/revoked/missing key and 403 NO_ACCESS to configuration unavailable. Never forward raw provider messages. Map other failures to unavailable.
- Published ceilings are 120 calls/minute per address and 300/minute per key. Spending or work-starting operations have a separate 90/minute ceiling and are excluded. Respect Retry-After for 429 RATE_LIMITED or TEAM_PAUSED. No automatic retries.
- Free test access does not establish permission to redistribute results to anonymous visitors. No explicit public-demo grant confirmed in the reviewed reference. Confirm terms with FileSure before exposing the proxy. Otherwise keep it disabled and retain the MCA route.

## Questions to resolve

Before Module 03, verify territorial aliases, effective dates and newer ownership labels against dated MCA rows. No complete all-era grammar, universal NIC edition, reserved serial list or definitive domestic LLPIN exception list established. Before Module 07, reconfirm sample membership, LLP payload casing, provider terms and rate scope. Before UI sign-off, inspect current rendered styles as described in the [design notes](design-system.md).
