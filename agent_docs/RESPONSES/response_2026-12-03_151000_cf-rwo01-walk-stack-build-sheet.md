<!-- Copy of ~/NEXTJS/CYBER_PHARMA/WALK_STACK/WALK_STACK_BUILD_SHEET_2026-12-03.md (SHA-256 1ec182d6068795da92eba5055f55b233eb8ea18d713728ca6d6a62c81ef66cd9), issued 3 December 2026 15:10 Asia/Dhaka. Content below unchanged. -->

# Walk stack build sheet — CUSTOMER_FEEDBACK_RWO_01 (3 December 2026)

**Built by:** the Engineer (Claudy), 08:55–09:10 UTC (14:55–15:10 Asia/Dhaka). **For:** the Director's walkthrough, alongside Q2 Track 1.

**The stack is ready and running.** All six checks pass. One real sign-in through a browser completed on each app at its fixed address.

This is preparation for a Director observation. It is not QA and proves nothing by itself. Nothing touches DEV, SCRATCH, alpha or any payment sandbox, and the stack holds no payment settings.

## Addresses

| What | Address |
|---|---|
| **OwedBook** | http://localhost:3000 |
| **Account & Billing** | http://localhost:3001 |
| **Mail viewer** (every email the stack sends lands here; nothing leaves the machine) | http://127.0.0.1:5703 |
| OwedBook build information | http://localhost:3000/api/build-info |
| Account & Billing build information | http://localhost:3001/api/build-info |

To sign in, use the app's "Email me a sign-in link" box. Then open the newest email for that address in the mail viewer, follow its link, and press **Sign in**.

## Builds

| | OwedBook | Account & Billing |
|---|---|---|
| Commit on `qa/customer-feedback-01` | `f2d1b4c3bc2f179045e11598d5d195a5f0202402` | `5d4c4fd0b10809d7749dbdb3a44488407ca03c0f` |
| Source | Plain `git archive` of that commit into `WALK_STACK/ob` | Plain `git archive` of that commit into `WALK_STACK/pp` |
| Dependencies | Hard-linked copy of the checkout's `node_modules`; lock file identical to the export | Same |
| **Run mode** | **Development mode (`next dev`).** Its production build fails on this commit (QA finding T1-F-01, recorded, not repaired here). Not attempted | **Production build** (`next build`, exit 0), served by `next start` |
| Server clock | UTC | UTC |
| **Build information reports** | `{"app":"ob","revision":"f2d1b4c3bc2f179045e11598d5d195a5f0202402","artifactId":"walk-owedbook-dev-f2d1b4c","invitationTransport":"hosted"}` | `{"app":"pp","revision":"5d4c4fd0b10809d7749dbdb3a44488407ca03c0f","artifactId":"walk-account-billing-prod-5d4c4fd"}` |
| Invitation transport | **`hosted`** (the default; `INVITATION_TRANSPORT` not set) | n/a |

The revision shown is the value the stack's settings give the app, set to the full SHA each export was made from.

## Containers and ports

All bound to 127.0.0.1. Container names begin `walk-`. None of 3100, 3101 or 5600–5699 is used. The QA Executor's `qa-q2-track1-*` containers were not touched.

| Name | Image | What | Port on this machine |
|---|---|---|---|
| `walk-db` | `supabase/postgres:17.6.1.165` | Database (also holds the others' shared local network) | 5700 |
| `walk-auth` | `supabase/gotrue:v2.196.0` | Sign-in service | 5701 (direct) |
| `walk-api` | `supabase/postgrest:v16.1` | Data API | 5702 (direct) |
| `walk-mail` | `supabase/mailpit:v1.30.2` | Mail viewer | 5703 |
| `walk-gateway` | `supabase/kong:2.8.1` | Gateway: one address for the sign-in service and data API (what the apps use), and the sign-in email template | 5705 |
| OwedBook | `next dev` from `WALK_STACK/ob` | App | 3000 |
| Account & Billing | `next start` from `WALK_STACK/pp` | App | 3001 |

**Sign-in service settings:** defaults apart from what a local stack needs:
- local addresses;
- the two apps' confirmation addresses allowed as return addresses;
- local mail;
- Supabase's standard `/auth/v1/verify` link paths;
- the sign-in email template from the configuration plan (template version 3). This is the template that sends the email-link address the apps expect.

Link lifetime, sign-up, email confirmation and rate limits are at their defaults.

**Mail guard:** each app's `MAIL_ALLOWLIST` lists exactly the seven `@walk.test` addresses in the cast (including `admin@` and `member@`). The guard allows no wildcards, so any other address, `@walk.test` or not, is blocked.

## Checks (EC-1 to EC-6)

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Ledger at 74, every checksum as in the repository | **PASS** | 74 ledger rows, last `0074_customer_feedback_profile_name.sql`. All 74 SHA-256 values equal the export's migration files (`logs/ledger_db.txt` against `logs/ledger_repo.txt`). Built by the repository's own `scripts/apbm007b/migrate-rehearsal.mjs fresh --through 74`: baseline script `scripts/db-bootstrap-baseline.sql` first, then 0001 to 0074 in order |
| 2 | Sign-up trigger listed and enabled; body from 0049 | **PASS** | `on_auth_user_created` on `auth.users`, enabled (`O`). Function `public.handle_new_user()` body identical to migration 0049 (`logs/check2_trigger.txt`, `logs/handle_new_user_db.sql`) |
| 3 | A sign-up through the sign-in service creates a profile row | **PASS** | `nobody@walk.test` signed up through the public sign-up endpoint. Profile row `7e9f7aaa-39b3-4c83-ae1e-4ca69cd188d6`, email `nobody@walk.test`, no name, created 09:06:29.18 UTC with the user. A `member` role row was created too. The address was then confirmed by following the confirmation email in the mail viewer (`logs/check3_profile_row.txt`) |
| 4 | A sign-in link for `owner@walk.test` arrives in the mail viewer | **PASS** | Requested through OwedBook's own `POST /api/auth/link` (answer: `request_received`). The email "Your sign-in link" to `owner@walk.test` arrived at 09:07:30 UTC. **Not opened.** The mail viewer shows it unread |
| 5 | No DEV or SCRATCH project, no payment setting, in the stack's settings | **PASS, one note** | Setting names: OwedBook and Account & Billing each `TZ, NEXT_PUBLIC_APP_ENV, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, MAIL_ALLOWLIST, NEXT_TELEMETRY_DISABLED, NEXT_PUBLIC_SITE_URL, APBM_BUILD_REVISION, APBM_BUILD_ARTIFACT_ID, PORT`. No `STRIPE_*`, `RESEND_API_KEY`, `INVITATION_TRANSPORT` or `APA_*`, and no DEV or SCRATCH reference, in any settings file or either running app's environment. **Note:** the database's billing deployment identity is bound to its built-in test reference (a constant in migration 0061, which is SCRATCH's project reference). The database needs this before it allows the simulated clock used for Walk Old Pharmacy, as the repository's rehearsal does. It is a database row, not a setting. The clock was disabled afterwards, so all accounts run on real time |
| 6 | Both apps answer on their ports; what Account & Billing's signed-in dashboard shows | **PASS** | OwedBook `/` 200; Account & Billing `/` 307 to its sign-in page. **The dashboard did not fail.** Signed in as `other-owner@walk.test`, it shows "Your account": Plan Active, OwedBook · monthly; pharmacies with access now 1; billed at next renewal 1; next payment 2 Jan 2027; Walk Other Pharmacy, NPI 1007000049, Active. It reads only the database. The Billing page, which calls the payment provider, was not opened; it is expected to fail here |

### Browser sign-in (hand-over condition)

Both runs used system Chrome through Playwright (headless) and each app's own email-link flow. The link was read from the mail viewer inside the script and never printed. Results: `logs/signin_check.json`; screenshots: `logs/signin_*.png`.

| App | Person | Steps seen | Result |
|---|---|---|---|
| OwedBook, http://localhost:3000 | `nobody@walk.test` | `/auth` "Login" → link requested ("If that address has an account, a sign-in link is on its way…") → email "Your sign-in link", one link, to `localhost:3000/api/auth/confirm` → `/auth/confirm` "Finish signing in", button "Sign in" → pressed → `/owedbook` | **Signed in.** Session cookie `cyph-ob-auth-local`. Page shows "No permitted stores … Your sign-in works, but no pharmacy is shared with this account at the moment." |
| Account & Billing, http://localhost:3001 | `other-owner@walk.test` | `/login` "Sign in" → link requested → email "Your sign-in link", one link, to `localhost:3001/api/auth/confirm` → `/auth/confirm` "Finish signing in", button "Sign in" → pressed → `/dashboard` | **Signed in.** Session cookie `cyph-pp-auth-local`. Dashboard as in check 6 |

These two sign-ins are the only ones made. They leave two opened sign-in emails in the mail viewer, and `last sign-in` set for those two people. No data was changed by them.

## Cast

| Address | State | How it was created |
|---|---|---|
| `owner@walk.test` | Owner of the account that owns Walk Main Pharmacy; saved name **Wendy Walker** | Registration path (database-level, below). The person was created through the sign-in service's admin interface the way Account & Billing's provisioning does, with the name from the registration form |
| `other-owner@walk.test` | Owner of the account that owns Walk Other Pharmacy; saved name Otto Walkover | Same registration path |
| `leaver@walk.test` | Accepted Member of Walk Main Pharmacy; saved name **Lee Leaver** | Invited by the Owner (`invitation_create` in the Owner's session). The person was created the way OwedBook's invitation sending does (admin interface, address confirmed) and accepted in their own session (`invitation_accept`). The name was saved in their own session (`profile_set_own_name`). **No invitation email was sent** |
| `unnamed@walk.test` | Accepted Member of Walk Main Pharmacy; **no** saved name | Same, without a name |
| `nobody@walk.test` | Signed up; no pharmacy; no invitation | Public sign-up through the sign-in service, then confirmed by its confirmation email (check 3) |
| `admin@walk.test`, `member@walk.test` | **Not created** | For the Director to invite |

## Prepared states: all DATABASE-LEVEL

Every state below needs the payment provider in real life. Here each was made through the database's own functions, with made-up provider IDs (`cus_walk…`, `sub_walk…`, `in_walk…`), in the order the apps call them. No audit row was inserted by hand: the database holds 69 audit rows, all written by its triggers. Receipt: `logs/seed_receipt.json`; seed script: `tools/walk-seed.mjs`.

| Pharmacy | State | How (database-level) |
|---|---|---|
| **Walk Main Pharmacy** | First pharmacy of the owner's account, from a registration, full details (1 Walk Main St, Albany, NY 12207, (555) 010-7001, PioneerRx). Live | Account & Billing's registration steps with the service identity: registration draft, `npi_reserve`, checkout operation, `npi_bind`, marked paid with made-up IDs, owner created, then `provision_paid_registration` |
| **Walk Old Pharmacy** | Added by the Owner, then removed at a period end (2 Dec 2026 02:53 UTC). Status `removed`. **No address details** (see "Could not do") | Under the account's **simulated billing clock** (20 Nov 2026), inside the first period (2 Nov to 2 Dec 2026): `store_quote_create`, `store_operation_claim`, invoice mapped and paid, `store_add_activate`; removal requested and committed (`store_lifecycle_request` / `commit`); clock moved past 2 Dec 02:53; `store_removal_finalize` returned `removed`. Renewal into the current period applied with `subscription_mirror_apply`; simulated clock then disabled |
| **Walk Second Pharmacy** | Added later by the Owner, with details (2 Walk Second Ave, Schenectady, NY 12305, (555) 010-7002, BestRx). Live. **Removal scheduled** | Real time: quote, `store_quote_set_details` (saved), claim, paid, `store_add_activate` (prorated 4701 cents); then `store_lifecycle_request('store_removal')` and commit |
| **Walk Other Pharmacy** | First pharmacy of the other owner's account (4 Walk Other Blvd, Newark, NJ 07102, (555) 010-7004, QS/1). Live | Registration path, as for Walk Main |

Both accounts' current period: 2 Dec 2026 02:53 UTC to 2 Jan 2027 02:53 UTC.

**Scheduled removal of Walk Second Pharmacy:** `2027-01-02T02:53:00Z` = **Saturday 2 January 2027, 08:53 in Asia/Dhaka** (UTC+6).

## Stop and remove

| Action | One command |
|---|---|
| Stop (keeps the data) | `~/NEXTJS/CYBER_PHARMA/WALK_STACK/tools/walk-stop.sh` |
| Start again after a stop | `~/NEXTJS/CYBER_PHARMA/WALK_STACK/tools/walk-start.sh` |
| Remove (stops the apps, deletes the `walk-` containers and all their data; this folder stays) | `~/NEXTJS/CYBER_PHARMA/WALK_STACK/tools/walk-remove.sh` |

The stop script stops only processes running from this folder on 3000 and 3001.

## Could not do, and why

1. **Account names.** The registration function names a new account after its first pharmacy. The accounts are therefore "Walk Main Pharmacy" and "Walk Other Pharmacy", not "Walk Pharmacy Group" and "Walk Other Group". No path renames an account, and I did not rename them by hand.
2. **Walk Old Pharmacy has no address details.** `store_quote_set_details` refused with `quote_expired`. The quote was created on the account's simulated clock (expiring 20 Nov 2026), but the save judges expiry by real time. The seed carried on to finish the prepared state; the app itself would refuse to continue (fail closed). This is listed as a defect below.
3. **Invitation emails for the two Members** were not sent. They were invited and accepted through the database functions the apps call, with no email.
4. **OwedBook runs in development mode,** as instructed, because its production build fails on this commit (T1-F-01).
5. **Not opened:** the Account & Billing Billing page, and the Owner's sign-in email (check 4).

## Defects seen, not repaired

| # | What | Where | Effect |
|---|---|---|---|
| W-D1 | The pharmacy-details save judges a quote's expiry by real time, while the quote is created on the account's billing clock | Migration 0073, `store_quote_set_details` (against `store_quote_create` in 0069) | Only when a simulated clock is enabled (test environments): details can never be saved, so an add-pharmacy attempt is refused under RB-2. With no simulated clock the two times are equal. **For the QA Lead to adjudicate; not established as a production defect** |

## How the build went (for the record)

- My seed script failed twice: once on the made-up provider-ID format, once on the simulated-clock ID format. Each time I deleted the database container and rebuilt from nothing rather than delete rows by hand. The checks above were all taken on the final database.
- The first sign-up confirmation link pointed at the wrong path, because a local sign-in service needs Supabase's standard link-path settings. I added them and resent the confirmation; the confirmation email you see is the resent one.

## Glossary

| Term | Meaning |
|---|---|
| Walk stack | This local copy of both apps and their services, for the Director's walkthrough only |
| Database-level | Made through the database's own functions with made-up provider IDs; no payment happened |
| Ledger | The database's record of which migrations were applied, with each file's fingerprint |
| Sign-up trigger | The database rule that creates a profile row when the sign-in service creates a person |
| Mail viewer | A local inbox that catches every email the stack sends |
| Gateway | The local front door that gives the apps one address for sign-in and data |
| Simulated billing clock | A database feature that lets one account's billing time be set by hand, used only for Walk Old Pharmacy and then disabled |
| Build information | Each app's `/api/build-info` page: which build is running |
| Development mode | Next.js serving straight from source, compiling pages on first visit; slower first loads than a production build |
