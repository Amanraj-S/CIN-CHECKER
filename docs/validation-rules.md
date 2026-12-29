# Validation contract

Module 04 gives a normalized length of 21 priority over the three-letter and hyphen prefix. This preserves CIN field diagnostics when several leading characters are wrong. The inferred pattern only guides feedback. See [B02](../BUGS.md).

Evidence IDs refer to the [research register](research.md). Distinguish invalid syntax, impossible values, unrecognized codes and historically documented values. Only the first two fail a local check.

## Input and feedback

1. validateBatch throws RangeError for over 2,000,000 UTF-16 code units or 10,000 nonblank rows. The caller must keep the paste for correction and show the error. The owner set the 10,000-ID maximum in Module 06. Blank lines are skipped and duplicate IDs consume one slot each. Each individual line is bounded by the paste budget. A wrong length produces an error with the full original value retained.
2. Split CRLF, LF or CR as logical breaks. Keep one-based physical line numbers and raw text. Ignore empty trimmed lines. Prompt if no values remain.
3. Trim outer whitespace and uppercase ASCII letters only. Show normalization. Keep interior spaces, Unicode lookalikes, punctuation and leading zeros intact. Compare normalized strings with a Map to mark repeats with their first line. Count every nonblank row once, including repeats.
4. Route by shape. A hyphenated short token or three letters followed by four digits suggests an LLPIN. A long positional token suggests a CIN even with a bad first character. Give both patterns when ambiguous. Do not label an ambiguous failure as a known entity.
5. Use the normalized text for one-based positions. Length uses JavaScript UTF-16 units. At 21 positions report the first bad character of each failing CIN field. At other lengths avoid guessing shifted fields. An LLPIN can also report prefix, separator and serial separately. Each issue has a field, severity, code, guidance and optional position.

Call validateIdentifier(raw) for one string and validateBatch(text) for a list. Both accept a trusted optional numeric reference year for deterministic testing. A valid result includes details and may have warnings. A failure has null details to prevent guesses about entity identity. Duplicate counts overlap valid and invalid totals. Whitespace-only batches return zero rows. A standalone empty string passed to validateIdentifier returns an empty-input error.

## CIN · 21 ASCII characters

|Positions|Example|Rule and meaning|
|---|---|---|
|1|L|L listed, U unlisted. Reject other letters. Listing and public ownership are different.|
|2–6|17110|Five digits, industry. R1 cites NIC-2004. Do not force a modern industry dictionary onto older records.|
|7–8|MH|Two letters for state or registrar area. Reject digits. Preserve unknown pairs with a warning.|
|9–12|1973|Four digits. Reject 0000 and future years as product plausibility checks against the current Indian calendar year, injected in tests. No arbitrary minimum (R3).|
|13–15|PLC|Three letters. Decode known ownership codes. Unknown triplets need manual confirmation.|
|16–21|019786|Six digits as text. R1 supports padding. No assumed checksum or nonzero rule.|

Example **X17A10M1197ZP2C01978B** has independent errors in all six fields. The industry issue points to position 4. A well-shaped unfamiliar code such as ZZ in positions 7–8 generates a warning and keeps the format valid.

### Reference data policy

R1 confirms MH (Maharashtra). R3 and R4 establish PN as a real code associated with Pune, Maharashtra. TG appears with Hyderabad, Telangana. Preserve original codes alongside labels. A CIN alone may not establish today's address or registrar.

The [reference table](../src/domain/reference.ts) uses dated examples and retains the two-letter code. DD and DN describe historical territories. OR denotes Odisha, UR Uttarakhand, CT Chhattisgarh and LH Ladakh. SK has secondary evidence only. State and type labels describe encodings. A transfer or reorganization may change how they relate to current records. See R9–R12 for evidence and gaps.

R2 ownership legend, grouped by meaning

- PLC public limited, PTC private limited. U with PLC can be valid.
- GOI union government, SGC state government.
- FLC public and FTC private with foreign association under the survey classification. These remain domestic CIN shapes.
- ULL public unlimited, ULT private unlimited. GAP public and GAT private guarantee/association.
- NPL historical Section 25 non-profit. Avoid claiming current legal privileges. OPC indicates a one-person company (R7 and R10).

### LLPIN · eight ASCII characters

R6 and F1 support three letters, one ASCII hyphen at position 4 and four digits. Check letter count, separator count and position, then digit count and characters. AAA-0565 retains its zero. AAA0565 lacks the separator. AA--0565 has two errors. No listing, industry, state, year or company ownership decoding. Foreign FLLPIN and FCRN are outside scope (R7, R3). Explain unsupported families when identifiable. Do not infer invalid registration from an unfamiliar identifier.
