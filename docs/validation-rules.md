# Proposed validation contract

Evidence IDs refer to the [research register](research.md). Distinguish invalid syntax, impossible values, unrecognized codes and historically documented values. Only the first two fail a local check.

## Input and feedback

1. Enforce disclosed batch and line limits before expensive processing. Reject overflow explicitly, preserve the input and never silently slice it. Choose limits after benchmarking at least 10,000 rows.
2. Split CRLF, LF or CR as logical breaks. Keep one-based physical line numbers and raw text. Ignore empty trimmed lines. Prompt if no values remain.
3. Trim outer whitespace and uppercase ASCII letters only. Show normalization. Keep interior spaces, Unicode lookalikes, punctuation and leading zeros intact. Compare normalized strings with a Map to mark repeats with their first line. Count every nonblank row once, including repeats.
4. Route by shape. A hyphenated short token or three letters followed by four digits suggests an LLPIN. A long positional token suggests a CIN even with a bad first character. Give both patterns when ambiguous. Do not label an ambiguous failure as a known entity.
5. Report expected and actual length. For aligned fields collect every independent error with positions. Avoid cascading field guesses after a missing character. Decode reliable fields only. Each issue carries field, code, severity and readable guidance.

## CIN · 21 ASCII characters

|Positions|Example|Rule and meaning|
|---|---|---|
|1|L|L listed, U unlisted. Reject other letters. Listing and public ownership are different.|
|2–6|17110|Five digits, industry. R1 cites NIC-2004. Do not force a modern industry dictionary onto older records.|
|7–8|MH|Two letters for state or registrar area. Reject digits. Preserve unknown pairs with a warning.|
|9–12|1973|Four digits. Reject 0000 and future years as product plausibility checks against the current Indian calendar year, injected in tests. No arbitrary minimum (R3).|
|13–15|PLC|Three letters. Decode known ownership codes. Unknown triplets need manual confirmation.|
|16–21|019786|Six digits as text. R1 supports padding. No assumed checksum or nonzero rule.|

Example **X17A10M1197ZP2C01978B** has independent errors in all six fields. For position 4 say “Industry code needs five digits. Found A at position 4.” For ZZ in positions 7–8 say “State code ZZ is unfamiliar. Check the MCA record.” A warning leaves format valid.

### Reference data policy

R1 confirms MH (Maharashtra). R3 and R4 establish PN as a real code associated with Pune, Maharashtra. TG appears with Hyderabad, Telangana. Preserve original codes alongside labels. A CIN alone may not establish today's address or registrar.

Working state candidates for verification against R5 include AS Assam, BR Bihar, DL Delhi, GJ Gujarat, HR Haryana, KA Karnataka, TN Tamil Nadu, UP Uttar Pradesh and WB West Bengal. F1 and R3 show examples of several pairs. Check OR/Odisha, UR/Uttarakhand, CT/Chhattisgarh, older AP/Telangana boundaries and merged territories individually. Do not substitute vehicle or GST codes. Before shipping, group dated records by pair, state and ROC, retain evidence for each mapping and flag conflicts. This is a partial research list.

R2 ownership legend, grouped by meaning

- PLC public limited, PTC private limited. U with PLC can be valid.
- GOI union government, SGC state government.
- FLC public and FTC private with foreign association under the survey classification. These remain domestic CIN shapes.
- ULL public unlimited, ULT private unlimited. GAP public and GAT private guarantee/association.
- NPL historical Section 25 non-profit. Avoid claiming current legal privileges. OPC is a proposed one-person company label pending a paired CIN record (R7 gives context only).

### LLPIN · eight ASCII characters

R6 and F1 support three letters, one ASCII hyphen at position 4 and four digits. Check letter count, separator count and position, then digit count and characters. AAA-0565 retains its zero. AAA0565 lacks the separator. AA--0565 has two errors. No listing, industry, state, year or company ownership decoding. Foreign FLLPIN and FCRN are outside scope (R7, R3). Explain unsupported families when identifiable. Do not infer invalid registration from an unfamiliar identifier.
