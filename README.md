# CIN Checker

**Module 02 · Design preview and development tools** · Independent recruitment assignment for FileSure India. No affiliation or endorsement implied.

A finance professional with a mixed list of Indian company and LLP identifiers should be able to find errors, see the original line and understand what each number encodes. The planned public page requires no login.

## What a check should show

|Example input|Expected local result|
|---|---|
|L17110MH1973PLC019786|Valid CIN · company · listed · Maharashtra · 1973 · public limited · registration 019786|
|AAA-1234|Valid LLPIN · LLP · listing, state, year and company type unavailable|
|AAA1234|Invalid · insert a hyphen after the third letter|

These are format examples. They make no claim about registration. **Check IDs** stays in the browser. **Check Registry** would send only one selected, supported example through a server to FileSure's free sandbox. A missing record is no evidence of fraud.

## Review locally

Use Node.js 24 LTS with npm. From the repository root run these commands in order.

```sh
npm ci --ignore-scripts
npm run dev
```

Open the local link Vite prints. Press Tab and Enter to show the palette and Space to hide it. The preview runs without credentials. Identifier validation starts in Module 03 and the input screen is scheduled for Module 05.

React and strict TypeScript power the preview. Vite builds the page, Tailwind supplies styles and Lucide provides icons. See the [architecture](docs/architecture.md) for future modules.

## Quality checks

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:coverage` and `npm audit`. Use `npm run format` to apply Prettier. Build before browser tests so Playwright exercises the current production assets.

```sh
npm run build
npx playwright install --only-shell chromium
npm run test:e2e
```

Use `npm run preview` to inspect dist locally. GitHub Actions runs the checks on pushes and pull requests. See [test evidence](TESTING.md) for local versions and browser options.

## Reading guide

- [Primary sources and sandbox contract](docs/research.md) · [Validation rules and examples](docs/validation-rules.md)
- [Design system](docs/design-system.md) · [Security and performance](docs/security-performance.md)
- [Delivery plan](docs/development-plan.md) · [Requirement coverage](docs/requirements-traceability.md)
- [Decisions](DECISIONS.md) · [Testing](TESTING.md) · [Bugs](BUGS.md) · [Changes](CHANGELOG.md) · [Contributor instructions](AGENTS.md)

The owner will provide original Markdown exports in ai-chats/. Review for sensitive disclosures before staging. No transcript has been generated.
