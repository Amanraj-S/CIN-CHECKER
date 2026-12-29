# Render deployment

`render.yaml` defines a static Render site. It builds the Vite app from the
repository root and serves `dist` with the project's security headers. Render
deploys the connected Git branch after each push.

## Deploy the local checker

1. Push this repository to GitHub, including `render.yaml`.
2. In Render, choose **New > Blueprint** and connect
   `Amanraj-S/CIN-CHECKER`.
3. Review the `cin-checker` static site and select **Apply**.
4. Wait for the build and open its `onrender.com` URL.

The browser-only format checker works on the static site. The FileSure registry
lookup is not deployed by this Blueprint: `/api/registry` requires a server and
is intentionally unavailable here. The existing public access review requires
provider permission and shared rate-limit controls before enabling that lookup.
Do not add `FILESURE_API_KEY` as a static-site environment variable; build-time
variables are embedded in browser assets.

## Registry deployment gate

To serve registry requests from Render, the project needs a server-side Render
service and a verified public request quota that applies across the service.
The current registry API relies on Vercel Firewall rules for those shared
quotas. The process-local limits in `server/registry.ts` do not replace them.
Keep `FILESURE_PUBLIC_SANDBOX_ENABLED` false until provider permission, shared
quota enforcement, log redaction, and cross-instance behavior are verified.
