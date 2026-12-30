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
- GET /v1/sandbox lists examples. The published table has 52 entities including AAB-8737 and AAD-7466. Module 07 rechecked U74999HR2015FTC056386 and AAB-8737 on 2026-12-29 and records this pair as built-in samples. Neither assignment example appears in that table. An example elsewhere in the specification does not confer sandbox access.
- Only authorized outbound request is GET https://api.filesure.in/v1/companies/{cin} with one format-validated CIN or LLPIN as the path segment, no body. Route detects CIN, LLPIN or foreign company ID. Exclude the latter. Other documented reads include company status, filings and extractions, all unnecessary here.
- Success JSON has data and meta. Check meta.requestId and data.cin against the request context (match the identifier, discard the request ID after validation). Inspect data.masterData.companyData, which may be null. Both examples use uppercase CIN inside companyData, including the LLP. Read status or llpStatus only after both identifiers match. Ignore director and charge arrays. Null or mismatched data cannot establish absence.
- Errors contain error.code, error.message and meta. Map 403 SANDBOX_ONLY to unsupported, 404 NOT_FOUND on this route alone to absent from FileSure, 401 invalid/revoked/missing key and 403 NO_ACCESS to configuration unavailable. Never forward raw provider messages. Map other failures to unavailable.
- Published ceilings are 120 calls/minute per address and 300/minute per key. Spending or work-starting operations have a separate 90/minute ceiling and are excluded. Respect Retry-After for 429 RATE_LIMITED or TEAM_PAUSED. No automatic retries.
- Free test access does not establish permission to redistribute results to anonymous visitors. No explicit public-demo grant confirmed in the reviewed reference. Confirm terms with FileSure before exposing the proxy. Otherwise keep it disabled and retain the MCA route.

## Module 03 · Code evidence

Rechecked on 29 December 2026. These observations support the labels in [reference.ts](../src/domain/reference.ts). A code indicates a registration area or category. Office names can cover multiple jurisdictions. The year inside a CIN records incorporation and cannot date a code change.

**R9.** [MoSPI ASI instruction booklet, item 9.3](https://mospi.gov.in/sites/default/files/publication_reports/Instruction.pdf#page=4) gives the field layout and 11 ownership codes. Preserve the original code for historical interpretation. [MCA list to 1980](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=1) illustrates WB and PN with 1862 and 1872 records. [MCA 2010 LLP list](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2010.pdf#page=1) shows AAA-0565 with a separate date.

**R10.** [MCA Cuttack notice](https://www.mca.gov.in/Ministry/pdf/STK7NoticeCuttack13_16082018.pdf#page=1) pairs U72200OR2014OPC018106 with an OPC name. This supports OPC and OR. [MCA Uttarakhand](https://www.mca.gov.in/Ministry/pdf/RocUttarakhandFinal_30082018.pdf#page=1) shows UR. [MCA Chhattisgarh](https://www.mca.gov.in/Ministry/pdf/STK7Chattisgarh_24102019.pdf#page=2) shows CT. [MCA list A–F](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListA_F.pdf#page=112) shows AN. These publications establish usage independently of current standing.

**R11.** Cross-check R4 [Annexure 4](https://www.dpiit.gov.in/static/uploads/2025/07/0d6159174c83f9e2800ad84cb30e4918.pdf) using the following PDF pages. Examples include PN with Pune, TZ with Coimbatore and TG with Hyderabad. Several pairs share one registrar, including DL and HR.

|PDF pages|Observed pairs|
|---|---|
|1–2|CH DL GJ HR MH PB PN RJ TN UP OR TG KA ML WB TZ AP UR KL|
|38 and 70–72|AS PY BR CT|
|111–112 and 155|MN JK MP GA|

**R12.** Additional evidence by territory

- [AR](https://aphwcl.nic.in/pdf/tender/notice/2026/Corrigendium.pdf#page=1), [HP](https://amrut.mohua.gov.in/uploads/saasci/01122025-Mountain-TownshipHimachal-Pradesh-35-Hect-SASCI.pdf#page=85), [JH](https://jsbccl.jharkhand.gov.in/assets/admin/uploads/career/Asst_Manager_%28ST%29.pdf#page=1), [TR](https://tripura.gov.in/sites/default/files/Notification_82.pdf#page=1), [NL](https://nidc.nagaland.gov.in/contact-us/) and [MZ](https://data.gov.in/files/ogdpv2cms/s3fs-public/datafile/aizawl.pdf#page=1) appear in public agency documents.
- [DD](https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2023/10/202310101415413411.pdf#page=1) and [DN](https://cdn.s3waas.gov.in/s35878a7ab84fb43402106c575658472fa/uploads/2024/01/2024011260.pdf#page=1) remain distinct in source identifiers. Retain both historical labels.
- [LD](https://cdn.s3waas.gov.in/s358238e9ae2dd305d79c2ebc8c1883422/uploads/2020/06/2020060390.pdf#page=1) and [LH](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2023/09/20230927302296646.pdf#page=1) distinguish Lakshadweep and Ladakh. [SK](https://www.zaubacorp.com/companies-list/state-SIKKIM/companytype-PTC/status-Active-company.html) is provisional based on secondary listings including U74999SK2016PTC013232.

## Questions to resolve

An authoritative SK row and effective dates for territorial changes remain open. No complete all-era grammar, universal NIC edition, reserved serial list or definitive domestic LLPIN exception list established. The Netlify demo returned sandbox records for both built-in samples. Permission for public display remains unverified. Before UI sign-off, inspect current rendered styles as described in the [design notes](design-system.md).
