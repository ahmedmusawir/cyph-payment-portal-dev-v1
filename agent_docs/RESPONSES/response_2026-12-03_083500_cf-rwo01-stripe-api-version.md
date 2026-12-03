<!-- Installed on the customer-feedback-01 branch on 3 December 2026. This answer was given in chat only (no Downloads copy was made at the time); the text below is the chat answer as given. The filename time is approximate: the request arrived at 08:33 Asia/Dhaka and the answer followed within minutes. -->

Account & Billing pins Stripe API version **`2026-04-22.dahlia`** in its own code. The one webhook endpoint on record uses **`2025-01-27.acacia`**. The alpha sandbox account's default version is not in the repository. All three are in the table; evidence follows.

| What | Version | Explicit or default | Proven from the repository? |
|---|---|---|---|
| Version the app sends on API requests | `2026-04-22.dahlia` | Explicitly pinned | Yes |
| Default of the installed `stripe` package | `2026-04-22.dahlia` | Package default (same value; unused) | Yes |
| Alpha webhook endpoint's version | `2025-01-27.acacia` | Chosen in the dashboard, recorded in docs | Recorded on 21 Nov 2026 only; not re-read since |
| Alpha sandbox account's default version | — | — | **No. Not recorded anywhere I could find. Not guessed** |

## API requests: explicitly pinned

- `src/server/stripeClient.ts:6`: `export const STRIPE_API_VERSION = '2026-04-22.dahlia';`
- `src/server/stripeClient.ts:16`: `client = new Stripe(key, { apiVersion: STRIPE_API_VERSION, timeout: STRIPE_TIMEOUT_MS, maxNetworkRetries: 0 });`
- The comment at `:1` calls this the portal's only Stripe client. The webhook handler uses it to verify each event (`src/server/webhook.ts:48`) and then re-reads the invoice, checkout session, customer, event and subscription (`:150, 234, 240, 274, 302`). So the full Stripe objects the app acts on all come back at `dahlia`.
- The scripts pin the same version: `scripts/stripe-catalogue.mjs:28` sets `apiVersion: '2026-04-22.dahlia'`, and `scripts/apbm007b/lib/stripe.mjs:10` reads the version from `stripeClient.ts`.

## The package default

- `package.json:41`: `"stripe": "^22.1.0"`. The installed copy is 22.1.0 (`node_modules/stripe/package.json:3`).
- `node_modules/stripe/cjs/apiVersion.js:5`: `exports.ApiVersion = '2026-04-22.dahlia';`
- The default equals the pinned value but is not what the app relies on.
- `^22.1.0` allows a newer 22.x on a fresh install, which could change the default. The explicit pin keeps requests at `dahlia` either way.

## The alpha webhook endpoint

- `DEPLOYMENT_CHECKLIST.md:70`: sandbox endpoint `cyph-v1-payment-alpha` created "(7 events, snapshot payload, API version `2025-01-27.acacia`; the handler uses the payload as a pointer only)".
- `agent_docs/RESPONSES/response_2026-11-21_110610_payment-alpha-webhook-delivery.md:8`: endpoint `we_1Ue5gQGnEQDyu3RRYxHdqat8`, "API version `2025-01-27.acacia`, exactly the seven required events. It is the only webhook endpoint in the sandbox." This was read with the Stripe CLI on 21 Nov 2026.
- `agent_docs/SESSIONS/session_2026-11-21.md:50` agrees.
- The architect's handoff accepts the mismatch (`agent_docs/ACTIONS/ABM007_FINAL/SOURCES/ARCHITECT_HANDOFF_CYPH_P6_APBM007_FINALIZE_2026-11-23.md:123`): "Signed webhook processing rereads authoritative Stripe objects using the app's pinned version. Endpoint API-version mismatch alone is not an established processing failure." The code never reads the event's `api_version` field.

## Not provable from the repository

- **The alpha sandbox account's default API version.** No document records it. Only a dashboard or API read of the sandbox would settle it.
- **Whether the alpha endpoint's version has changed since 21 Nov 2026.** The record is from that day's read only.

## For the new QA sandbox

- **Requests need nothing set.** The app sends `2026-04-22.dahlia` on every request whatever the account default is.
- **Webhook endpoint:** I recommend `2026-04-22.dahlia`, so event payloads match the version the app reads. Choose `2025-01-27.acacia` instead only if QA should mirror alpha exactly.
- **Either version works with the handler**, because it re-reads each object at `dahlia` and uses the event payload only as a pointer.
- **Keep the same seven events and "snapshot" payload style as alpha.** The handler was written against snapshot events.

I did not open `.env.example` or `.env.local`. Nothing was edited and no Stripe call was made. The checkout is on `main` at `c7d0314` with only the 11 retained ZIPs untracked.

<!-- Later note (3 Dec 2026, records install): the endpoint-version recommendation above was revised in the next answer (response_2026-12-03_084349_cf-rwo01-qa-sandbox-stripe-config.md) to `2025-01-27.acacia`, matching alpha. -->
