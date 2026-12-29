# Render Free Web Service

Deploy the `deploy/render-free` branch from the repository root. A single Node
service serves the Vite build and the same-origin `/api/registry` route. Render
Key Value stores only expiring quota counters. Both services use the Free plan.

## Existing deployment

The Blueprint tracks `deploy/render-free`. Push the verified GitHub revision to this branch to trigger deployment. Keep Blueprint Auto Sync enabled. A push only to `main` does not advance this branch. Check the live commit in Render Events and open `/healthz`. Existing secrets stay in the web service Environment settings. If sandbox use is authorized, set `FILESURE_PUBLIC_SANDBOX_ENABLED` to exactly `true` there and save and deploy.

## New deployment

1. In [Render](https://dashboard.render.com/), choose **New → Blueprint**.
   Connect the CIN-CHECKER GitHub repository. Choose branch `deploy/render-free`
   and Blueprint path `render.yaml`. Name the Blueprint `cin-checker`.
2. Check that the preview lists **Web Service** and **Key Value**, both **Free**
   in Singapore. The workspace needs an available free Key Value slot.
3. Enter the sandbox key as `FILESURE_API_KEY` in the Render prompt. Paste
   only the value, without quotes. Keep secrets in Render's Environment settings.
   Set `FILESURE_PUBLIC_SANDBOX_ENABLED` to `true` only if FileSure permits
   public sandbox use. Set it to `false` to host only the format checker.
   The Blueprint supplies `REDIS_URL` using the private connection.
4. Click **Deploy Blueprint**. Wait for the service to become Live. Open its
   default HTTPS onrender.com URL. Check **Try sample data → Check IDs →
   Details → Check Registry** for the first sample and look for a sandbox match.
5. To change credentials, open the web service's **Environment** page and
   choose **Save and deploy** after editing the variables.

For manual setup create a private Free Key Value instance with no eviction,
then a Free Node Web Service in the same region. Set `REDIS_URL` to the
internal connection URL and set both FileSure variables above. Use the build
and start commands in [render.yaml](../render.yaml). Render supplies PORT and
RENDER_EXTERNAL_HOSTNAME automatically. Health check path: `/healthz`.

The registry accepts only sandbox keys. Configuration errors indicate a disabled
sandbox, missing or malformed key, or provider authentication/access failure.
If the quota store is unreachable, lookups return unavailable. Check the internal
connection URL and service region. Each client IP is limited to 10 requests per
rolling minute, with a shared limit of 60. The free store loses counters on
restart. The service sleeps after 15 idle minutes. Open the homepage and wait for
it to wake before trying the lookup. See [Render free limits](https://render.com/docs/free).
