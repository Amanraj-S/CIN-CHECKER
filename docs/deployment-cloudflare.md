# Cloudflare Workers hosting

The existing `cin-checker` Worker hosts both the Vite site and `POST /api/registry`.
The Worker name must match [wrangler.jsonc](../wrangler.jsonc). Static files
are built into `dist`. The Worker entry point and secrets stay outside that directory.

## Connect the existing Worker

1. Open **Workers & Pages → cin-checker → Settings → Builds**. Select the
   CIN-CHECKER GitHub repository, production branch `main`, and repository root.
2. Use **Build command** `npm run build` and **Deploy command**
   `npx wrangler deploy`. Remove any static-only command-line override such as
   `--assets dist`. Use Node.js 24. The first approved deployment applies the
   SQLite Durable Object migration and creates the `SANDBOX` binding. Keep the
   binding, the migration tag and the class name in source control.
3. Check **Deployments** for the revision containing `worker/index.ts`. If the
   dashboard still reports static assets only, check the selected branch, build
   root and deploy command. The format checker works without the sandbox.
4. After independent review and deployment approval, open **Settings → Runtime variables
   and secrets → Add**. Choose **Secret** and enter `FILESURE_API_KEY` with the
   FileSure test key. Paste only the value. Never use a live key, a build-time
   variable or a browser-exposed prefix.
5. Public sandbox access defaults off. Confirm FileSure allows public display and
   verify limits privately first. When authorized, add
   `FILESURE_PUBLIC_SANDBOX_ENABLED` with the exact text `true` as a second
   runtime secret. Save and deploy. Set it to `false` to disable public lookups.
   Keep test credentials out of preview builds.
6. Open the Worker HTTPS URL. Use **Try sample data → Check IDs → Details →
   Check Registry** on the first or second sample only. Confirm the response
   contains only the selected sandbox record. Never paste a key into the page.

## Local review

Use `npm ci --ignore-scripts` and `npm run worker:dev` for Wrangler's local
runtime. Use a private, ignored `.dev.vars` file for local Worker secrets.
`npm run worker:check` prepares a dry-run bundle without publishing. The Vite
development server still reads its local test key from `.env.local`.

## Lookup behavior

The Worker permits the two built-in sandbox examples from shared/registry.ts by default. To permit additional FileSure-approved free samples, set FILESURE_SANDBOX_IDS to their comma-separated identifiers in the Worker runtime. Only the selected ID is sent. Unlisted IDs stop before transport.

One SQLite-backed Durable Object coordinates 10 starts per client and 60 total in a rolling minute.
It discards idle counters after one minute and stores no company identifiers or
results. A missing key, a disabled flag or rejected provider credentials produce
a configuration error. Quota failures stop lookups. A 429 requires waiting before
another manual attempt. The sandbox never establishes live registration.

[Worker assets](https://developers.cloudflare.com/workers/static-assets/) ·
[Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) ·
[Durable Object limits](https://developers.cloudflare.com/durable-objects/platform/pricing/)
