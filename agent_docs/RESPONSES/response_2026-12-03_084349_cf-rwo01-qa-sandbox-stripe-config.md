<!-- Installed on the customer-feedback-01 branch on 3 December 2026 from the Engineer's Downloads copy `ENGINEER_ANSWER_QA_SANDBOX_STRIPE_CONFIG_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md` (SHA-256 440e4739573c84209091aebcad5edc12f788b5a6c6294d8df7234f3a06717cd2). Content below is unchanged. -->

# Minimum Stripe configuration for the Cyber Pharma QA sandbox

**Date:** 3 December 2026, Asia/Dhaka · **Engineer:** Claudy · **Read-only**

The repaired candidate needs four things in the new QA sandbox: one price, one Billing Portal configuration, one webhook destination with seven events, and seven Stripe and Supabase settings. **The webhook destination itself is unresolved:** nothing in the repositories establishes a QA host.

Sources: the repaired Account & Billing candidate in the Return 03 work lane (`…/CUSTOMER_FEEDBACK_RWO_01_WORK/pp`, which is `main` plus the r03 patch). Every file cited below is byte-identical on `main` at `c7d0314` except `src/server/storeOperations.ts`, which the patch changes (fail-closed details save): its price check and invoice metadata are unchanged but sit at lines 87-88 and 265 on `main` (92-93 and 300 in the candidate). OwedBook has no Stripe code. No environment file was opened, no provider was called, nothing was edited.

## 1. Product and price

There is one product with one price. The app finds the price by its ID (setting `STRIPE_PRICE_STORES`), not by lookup key, and checks its shape at run time.

| Field | Required value | Enforced by the app | Source |
|---|---|---|---|
| Mode | Test, active | Yes | `src/server/storeOperations.ts:92`: `!price.livemode && price.active` |
| Currency | `usd` | Yes | `storeOperations.ts:92`; checkout `src/server/checkout.ts:118` `expected_currency: 'usd'` |
| Type | Recurring, monthly, every 1 month, licensed (per-seat quantity) | Checked by the catalogue script, not the app | `scripts/stripe-catalogue.mjs:39-40, 50` |
| Pricing model | Tiered, graduated, exactly 2 tiers | Yes | `storeOperations.ts:92-93`: `billing_scheme === 'tiered' && price.tiers_mode === 'graduated' && t.length === 2` |
| Tier 1 | Up to 1 unit, 9900 cents per unit, no flat fee | Yes (9900) | `storeOperations.ts:93`: `t[0].up_to === 1 && t[0].unit_amount === 9900`; `stripe-catalogue.mjs:41` |
| Tier 2 | Up to infinity, 4900 cents per unit, no flat fee | The app reads the amount from Stripe (`> 0`), but the quote uses the constant 4900, so any other value breaks totals | `storeOperations.ts:93`; `src/server/pricing.ts:7-8` `FIRST_STORE_CENTS = 9900`, `ADDITIONAL_STORE_CENTS = 4900` |
| Lookup key | `owedbook_stores_v1` | Not by the app; the catalogue script finds the price by it | `stripe-catalogue.mjs:8, 27, 43` |
| Metadata | `apbm_key=owedbook_stores_v1` on product and price | Script only | `stripe-catalogue.mjs:48, 51` |

**Optional:** the APA test promotion code `APA10SANDBOX`, a 10% one-time coupon with metadata `apbm_key=apa_sandbox_fixture_v1` (`stripe-catalogue.mjs:10, 86-87`). It is needed only if QA tests the discount; the app accepts a code only when it is also listed in `APA_PROMOTION_CODES` (`src/server/pricing.ts:19-21, 30`). Alpha leaves that setting unset (`cloudbuild.yaml:15`).

**The repository's own setup script creates exactly this:** `scripts/stripe-catalogue.mjs` (dry run by default, `--apply` creates what is missing, never edits a mismatch). Running it is a provider call and needs your authorization. It reads its key from `.env.local` (`:19`), so the QA key would have to be in that file when it runs.

## 2. Billing Portal configuration

One configuration, used by ID (`STRIPE_PORTAL_CONFIGURATION`, must start `bpc_`). The account's default portal settings are not used. The app checks it before the first portal session and refuses to open the portal otherwise (`src/server/billing.ts:114-124`).

| Feature | Required | Source |
|---|---|---|
| Active, test mode | Yes | `billing.ts:120` |
| Update payment method | **On** | `billing.ts:122` |
| Invoice history | **On** | `billing.ts:122` |
| Cancel subscription | **On, at period end** | `billing.ts:121` |
| Cancellation proration | None (script value; not checked by the app) | `stripe-catalogue.mjs:70` |
| Change plan / quantity (subscription update) | **Off** | `billing.ts:120` |
| Update customer details | **Off** | `billing.ts:120` |
| Headline | "Cyber Pharma — OwedBook billing" (script value; optional) | `stripe-catalogue.mjs:67` |
| Metadata | `apbm_key=owedbook_portal_v1` (script finds it by this) | `stripe-catalogue.mjs:9, 61, 73` |
| Return address | Set per session by the app (`<site>/billing`); no portal default needed | `billing.ts:109` |

## 3. Webhook events, format and version

**Events, exactly these seven** (`src/server/webhook.ts:17-20`; same list in `DEPLOYMENT_CHECKLIST.md:72-74`):

1. `checkout.session.completed`
2. `checkout.session.expired`
3. `invoice.paid`
4. `invoice.payment_failed`
5. `customer.subscription.created`
6. `customer.subscription.updated`
7. `customer.subscription.deleted`

**Payload format:** snapshot. Alpha's endpoint is recorded as "7 events, snapshot payload" (`DEPLOYMENT_CHECKLIST.md:70`). The handler verifies the signature with `constructEvent` (`webhook.ts:48`), which expects a snapshot event, then re-reads each object from Stripe (`webhook.ts:150, 234, 240, 274, 302`).

**Endpoint API version: `2025-01-27.acacia`.**
- This matches alpha's endpoint (`DEPLOYMENT_CHECKLIST.md:70`; `agent_docs/RESPONSES/response_2026-11-21_110610_payment-alpha-webhook-delivery.md:8`) and the new account's default.
- **This revises what I recommended yesterday (`2026-04-22.dahlia`).** QA is meant to predict alpha's behaviour, so matching alpha's endpoint is the more faithful choice.
- The app works with either version. Its own requests are pinned to `2026-04-22.dahlia` whatever the account default is (`src/server/stripeClient.ts:6, 16`), it uses the event payload only to find the object, and it never reads the event's `api_version`. The architect recorded this: "Endpoint API-version mismatch alone is not an established processing failure" (`agent_docs/ACTIONS/ABM007_FINAL/SOURCES/ARCHITECT_HANDOFF_CYPH_P6_APBM007_FINALIZE_2026-11-23.md:123`).
- **Not established:** which version a command-line listener (`stripe listen`) formats forwarded events in. If QA uses a listener (section 5), the version shown in its first delivered event should be recorded.

## 4. Settings the app needs

All four Stripe settings must be present and well formed, or **every** Stripe call fails, not only webhooks (`src/server/stripeClient.ts:21-29`; `DEPLOYMENT_CHECKLIST.md:82`).

**Secrets**

| Name | Format the app checks | Source |
|---|---|---|
| `STRIPE_SECRET_KEY` | Test key only: `sk_test_` or `rk_test_` | `stripeClient.ts:14-15` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_`. Belongs to one webhook destination; a listener has a different one from a registered endpoint (`DEPLOYMENT_CHECKLIST.md:75`) | `stripeClient.ts:25-26` |
| `SUPABASE_SECRET_KEY` | Server key of the QA database | `src/utils/supabase/admin.ts:16` |
| `RESEND_API_KEY` | Only for billing notices; leave unset for QA unless mail is authorized | `src/server/billingNotices.ts:45` |

**Identifiers** (not secret in themselves; alpha stores them in Secret Manager anyway, `cloudbuild.yaml:9-11, 104`)

| Name | Format | Source |
|---|---|---|
| `STRIPE_EXPECTED_ACCOUNT` | `acct_` — the QA sandbox account. The app refuses to make business calls with a key from any other account | `stripeClient.ts:24, 33-39` |
| `STRIPE_PRICE_STORES` | `price_` — the price from section 1 | `stripeClient.ts:22` |
| `STRIPE_PORTAL_CONFIGURATION` | `bpc_` — the configuration from section 2 | `stripeClient.ts:23` |

**Ordinary settings**

| Name | Why it matters for Stripe QA | Source |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Its project reference becomes the `apbm_db` marker written on every customer, checkout session and subscription | `src/server/stripeMirror.ts:11-13`; `checkout.ts:15` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Sign-in | `src/utils/supabase/client.ts:7` |
| `NEXT_PUBLIC_SITE_URL` | Return addresses for checkout and portal | `src/lib/appIdentity.ts:45` |
| `NEXT_PUBLIC_APP_ENV` | Written on add-pharmacy invoices as `apbm_env` (`staging` or `local`) | `storeOperations.ts:300` |
| `APA_PROMOTION_CODES` | Optional; `APA10SANDBOX` only if the discount is tested | `pricing.ts:20` |
| `MAIL_RECIPIENT_POLICY`, `MAIL_ALLOWLIST`, `BILLING_EMAIL_FROM` | Mail guard; keep closed for QA | `src/server/mailGuard.ts:13, 20`; `billingNotices.ts:73` |
| `ALLOW_TEST_CLOCK` | Scripts only (test clocks); never against DEV | `scripts/apbm007b/fixture-clock.mjs:23`; `cloudbuild.yaml:17` |
| `ALLOW_SYNTHETIC_SUBSCRIPTIONS` | Leave unset | `src/server/billing.ts:27`; `cloudbuild.yaml:16` |

**Do not reuse alpha's Secret Manager names** (`cyph-payment-alpha-*`, `upload-secrets.sh:24-29`; `cloudbuild.yaml:104`). They feed the alpha service.

## 5. QA webhook destination and isolation: UNRESOLVED

**No QA destination is established in either repository.** The only registered endpoint on record is alpha's, in the alpha sandbox (`DEPLOYMENT_CHECKLIST.md:72`). There is no QA host, Cloud Run service or deploy file for QA.

**The established QA pattern** is a command-line listener forwarding to a local proof build:
- `src/app/api/webhooks/stripe/route.ts:2`: "Local: `stripe listen --forward-to localhost:3001/api/webhooks/stripe` with that listener's signing secret."
- `scripts/apbm007b/proof-serve.mjs:30` serves the QA proof build of Account & Billing on port 3101.

The proposal follows. It is not a decision; choosing it is yours.

**Proposal:** one listener, signed in to the QA sandbox, forwarding the seven events to the local QA proof build (`localhost:3101/api/webhooks/stripe`), with `STRIPE_WEBHOOK_SECRET` set to that listener's secret. No registered endpoint in the QA sandbox.

**How to prove it cannot reach alpha or DEV.** Each step names what it proves; steps 1 to 3 need a provider read and steps 4 and 5 need reading the QA settings, so none was done here.

| # | Proof | What it shows | Basis |
|---|---|---|---|
| 1 | List webhook endpoints and event destinations **in the QA sandbox**: expect none, or only a QA host | Nothing in QA sandbox delivers to alpha's URL | `scripts/apbm007b/lib/stripe.mjs:48-55` (`deliveryPaths`: endpoint hosts, event destinations, local listeners) |
| 2 | List endpoints **in the alpha sandbox**: expect alpha's single endpoint, unchanged | Alpha's endpoint is in a different account, so it never receives QA's events | `response_2026-11-21_…:8`: "It is the only webhook endpoint in the sandbox" |
| 3 | Confirm the QA account ID differs from alpha's (`acct_1RxzixGnEQDyu3RR`, recorded in the same file, line 7) | The two sandboxes really are separate | Same file, line 7 |
| 4 | QA app: `STRIPE_EXPECTED_ACCOUNT` = QA account; key is a QA test key | The QA build cannot create objects in alpha's sandbox (account guard) | `stripeClient.ts:33-39` |
| 5 | QA app: `NEXT_PUBLIC_SUPABASE_URL` points at the QA database, not DEV (`yrsuwikjnbmvpznrgydb`, `deploy.sh:18`) | QA's events land in QA's database only | `scripts/apbm007b/env-preflight.mjs:29-31` reports SCRATCH, DEV or other by name only |
| 6 | Send one unsigned or wrongly signed request to the QA receiver: expect 400 `invalid_signature` | A delivery signed for another destination is refused **before** any database write | `webhook.ts:48-50`; the receipt insert is later, at `webhook.ts:59` |

**Still open within the proposal:**
- **Which database QA uses.** Steps 5 and 6 assume an isolated QA database (SCRATCH or local); the repositories do not settle it for this round.
- **Which account the listener is signed in to.** `deliveryPaths` counts local listeners but cannot tell which account they serve. The listener's account must be shown separately, and only one listener should run (`DEPLOYMENT_CHECKLIST` rule quoted in Return 03 `14_ROUTING_ASSESSMENT.md`).
- **If you prefer a deployed QA host** instead of a local listener, none exists yet. It would need its own service, secret names and Supabase project, under its own release.

## Not done

No provider call, no dashboard read, no environment or secret file opened, no edit, no Git command beyond reading. The account default `2025-01-27.acacia` is taken from your message, not verified.

Deployment remains on hold. Q2 and Gate D are not released.

## Glossary

| Term | Meaning |
|---|---|
| Graduated tiers | Each unit is priced by the tier it falls in: the 1st pharmacy at 9900 cents, the 2nd onward at 4900 each |
| Licensed | Billed by a set quantity (number of pharmacies), not by metered usage |
| Lookup key | A stable name for a price, used by the setup script to find it |
| Billing Portal configuration | The saved feature set for the payment provider's hosted billing page |
| Snapshot event | A webhook event that carries a copy of the object; the alternative "thin" event carries only a reference |
| Endpoint API version | The format version the provider uses for events sent to one destination |
| Listener | The provider's command-line tool forwarding events to a local address, with its own signing secret |
| Signing secret | The `whsec_` value that proves a delivery came from the configured destination |
| `apbm_db` marker | The database project reference the app writes on payment objects so each environment recognises its own |
