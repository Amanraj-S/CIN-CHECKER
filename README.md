# CIN Checker

**Module 01 · Research and architecture only** · Independent recruitment assignment for FileSure India. No affiliation or endorsement implied.

A finance professional with a mixed list of Indian company and LLP identifiers should be able to find errors, see the original line and understand what each number encodes. The planned public page requires no login.

## What a check should show

|Example input|Expected local result|
|---|---|
|L17110MH1973PLC019786|Valid CIN · company · listed · Maharashtra · 1973 · public limited · registration 019786|
|AAA-1234|Valid LLPIN · LLP · listing, state, year and company type unavailable|
|AAA1234|Invalid · insert a hyphen after the third letter|

These are format examples. They make no claim about registration. **Check IDs** stays in the browser. **Check Registry** would send only one selected, supported example through a server to FileSure's free sandbox. A missing record is no evidence of fraud.

## Review locally

Open this folder in a Markdown viewer with Mermaid support. No dependencies, environment variables or setup required. There is no runnable app, npm project, CI, build, screenshot or deployment yet. Do not supply a key. Planned stack and module boundaries appear in the [architecture](docs/architecture.md). Setup commands will accompany the tooling.

## Reading guide

- [Primary sources and sandbox contract](docs/research.md) · [Validation rules and examples](docs/validation-rules.md)
- [Design system](docs/design-system.md) · [Security and performance](docs/security-performance.md)
- [Delivery plan](docs/development-plan.md) · [Requirement coverage](docs/requirements-traceability.md)
- [Decisions](DECISIONS.md) · [Testing](TESTING.md) · [Bugs](BUGS.md) · [Changes](CHANGELOG.md) · [Contributor instructions](AGENTS.md)

The owner will provide original Markdown exports in ai-chats/. Review for sensitive disclosures before staging. No transcript has been generated.
