# Q2 Track 1 — QA execution report

**Candidate High finding T1-F-01.** OwedBook's production build exits 1 because Next.js rejects the named `cleanName` export from `src/app/api/profile/name/route.ts`. Jest and standalone typecheck were green. The product source was preserved.

**Disposition requested:** QA Lead adjudication of Q2 Track 1.

**Coverage:** 55 check IDs, 35 BLOCKED, 2 FAIL, 1 NOT RUN, 14 PASS, 3 RECORDED. The entry restrictions and application origin contract excluded the complete authenticated journey matrix. No completed partial assertion is used as proof of a larger blocked journey.

**Period:** 2026-12-03T13:49:39+06:00 through 2026-12-03T14:02:41+06:00. Servers run in UTC.

| Candidate | Branch | Full SHA |
|---|---|---|
| OwedBook | qa/customer-feedback-01 | f2d1b4c3bc2f179045e11598d5d195a5f0202402 |
| Account & Billing | qa/customer-feedback-01 | 5d4c4fd0b10809d7749dbdb3a44488407ca03c0f |

Both heads matched at entry and exit. The three release documents, hashes, two export manifests and path diffs are included. Tracked environment templates were excluded at extraction. Manifest paths cover the resulting exports before dependency installs. Neither product .env.local was read.

## Results

| ID | Status | Evidence or blocker |
|---|---|---|
| A-1 | PASS | Both release branches and heads matched at entry and close. No tracked changes. The same 11 unrelated ZIPs remained untracked. |
| A-2 | PASS | Both path inventories reviewed against main. Product commits contain 46 OwedBook and 27 Account & Billing paths, plus separate QA/engineering records in the bound candidates. No protected pricing, Stripe client, proxy, deployment, lockfile or pre-0072 migration files changed. OwedBook updates its tracked environment template. |
| A-3 | FAIL | Both Jest suites, standalone typechecks and lint passed. OwedBook production build failed on the profile route export. Account & Billing production build passed. T1-F-01. |
| A-4 | PASS | Three live local function definitions diffed from 0071 and 0074. Audit diffs cover routing, fields and display markers. Activation changes cover storage of pharmacy details. |
| A-5 | BLOCKED | Both emitted browser static trees passed the candidate scanner and caught all three planted files. OwedBook emitted bundles before its production build failed, so complete-build evidence is unavailable. |
| A-6 | PASS | Credential-pattern scan passed for the available application build output and selected evidence. Dummy scanner canaries were explicitly recognized. OwedBook production output is incomplete. |
| A-7 | BLOCKED | Supplied store integration requires SCRATCH and Stripe. The stock RLS harness requires an approved hosted project reference. Neither was executed or retargeted. |
| B-1 | PASS | Fresh QA PostgreSQL with baseline and GoTrue auth schema advanced to 71 ledger entries. |
| B-2 | PASS | Injected failure, schema and ledger rollback, forward apply and repeat ledger skip demonstrated for 0072, 0073 and 0074. Final ledger 74. Repeat was through the fingerprint-aware local runner. |
| B-3 | PASS | One seeded synthetic audit row, same count and SHA-256 through all three migrations. This proves preservation for that fixture. |
| B-4 | RECORDED | Separate clones: 0073 applied without 0072, and 0074 applied after 0072 without 0073. The first clone attempt was invalid because ownership differed. |
| B-5 | FAIL | The repaired OwedBook production build failed. Reference applications served public pages. The 0071 pair lacked the detail RPC; a valid application quote still needs the earlier provider reads and the approved local origin. |
| C-1 | PASS | Ten database-level viewer/store combinations matched expected access. Mixed Owner/admin role showed store-admin scope on the other account. Successful pages contained only in-scope business suffixes. |
| C-2 | PASS | Seeded audit observations: Owner received requester name, email, error and checkout row. Store admin received name, with no requester email, error or checkout row. |
| C-3 | BLOCKED | Complete removal, transfer, re-add and owner replacement audit journeys need a working authenticated application at an approved origin. C-9 covers a direct removed-only database fixture. |
| C-4 | BLOCKED | The database fixture showed a pharmacy insert row and zero checkout rows for the store admin. The rendered wording and complete first-pharmacy journey were unreached. |
| C-5 | BLOCKED | Complete lifecycle and default/expanded history assertions need the bound authenticated journey. Synthetic database rows do not establish the lifecycle. |
| C-6 | BLOCKED | Viewer-specific rendered headline/step relationships and the page edge were unreached. |
| C-7 | BLOCKED | The full actor series needs invitation, scheduler and account workflows available through the app. The database matrix did not cover all five actor cases. |
| C-8 | BLOCKED | Database cursor, page limit and default read filtering passed. UI filters and local times were unreached. |
| C-9 | RECORDED | Database-level sole-pharmacy removal fixture caused the owner audit RPC to refuse with 42501. Fixture was rolled back. |
| D-1 | BLOCKED | Hosted-path fallback journey requires compatible local origins. Local signup mail was captured separately and does not establish unchanged invitation fallback or APP-001. |
| D-2 | BLOCKED | The end-to-end dedicated invite request and local sender capture were unreached. Candidate unit coverage ran, but is not a delivered invitation. |
| D-3 | BLOCKED | The confirmation entry redirected toward a fixed origin outside released QA ports. No token lifecycle was exercised. |
| D-4 | BLOCKED | Replacement/expiry needs working invite and confirmation routes, plus a separate local auth setting instance. |
| D-5 | BLOCKED | Invitation recipient binding and revocation journeys were unreached. |
| D-6 | BLOCKED | Invitation dispatch limits and blocked-recipient journeys were unreached. |
| D-7 | BLOCKED | Local captured sender failure and separate dispatch-claim journeys were unreached. |
| D-8 | BLOCKED | The full hostile-name and transport settings matrix requires the dedicated invite path. Suite results provide unit coverage only. |
| D-9 | NOT RUN | No Part D end-to-end mail was generated. The available signup-mail count is recorded without its contents. |
| E-1 | BLOCKED | Database profile save worked, but the header, people, audit and invitation email were not exercised together. |
| E-2 | PASS | Five direct disallowed updates refused. Valid own name changed; another profile stayed untouched. QA transaction rolled back. |
| E-3 | BLOCKED | Real local direct signup returned HTTP 200 and created a matching profile. Invitation first sign-in and Owner registration could not complete at the released origins. |
| E-4 | BLOCKED | Second-save failure and header-repair UI require an authenticated app at the approved origin. |
| E-5 | BLOCKED | Full route-level input and origin matrix requires working same-origin session setup. Unit tests ran independently. |
| E-6 | RECORDED | Both Owner and store-admin database reads showed the new requester name in an old audit row. No UI rendering assertion. |
| E-7 | BLOCKED | Separate controlled auth setting matrix and downstream invite/audit observations were unreached. |
| E-8 | BLOCKED | Account-takeover reproduction was outside the executable safety boundary. No takeover outcome or severity finding was inferred. |
| E-9 | BLOCKED | Separate sign-in setting instance and full downstream display observations were unreached. |
| E-10 | PASS | Local profile RPC replaced a long preexisting stored name with a valid name. Blank save was refused and the repaired name remained. Transaction rolled back. |
| E-11 | PASS | One legitimate service-role profile update and one superadmin email edit passed the guard. Transaction rolled back. |
| F-1 | BLOCKED | Full signed-in role/address matrix needs an authenticated browser at a supported local origin. |
| F-2 | BLOCKED | Removed and never-invited member states were unreached in the browser. Candidate unit suite ran. |
| F-3 | BLOCKED | People-page invitation history and delivery wording were unreached in an authenticated browser. |
| F-4 | BLOCKED | Database-level scheduled-removal line was not reached in an authenticated billing view. |
| F-5 | BLOCKED | The three-zone authenticated first-paint and hydration matrix was unreached. Server TZ was UTC. Date tests ran in Jest. |
| F-6 | BLOCKED | Public expired/continue surfaces rendered in all engines. Pending-confirmation path could not be armed at the released origins. |
| F-7 | BLOCKED | Full registration hydration and stale-error matrix requires a working registration origin. Suite form assertions ran. |
| F-8 | PASS | Brand and consistent sign-in title pattern observed on six candidate sign-in pages in each engine. OwedBook observations used candidate development mode; production is blocked by T1-F-01. |
| F-9 | BLOCKED | Full changed-control tree and keyboard matrix needs the unavailable authenticated views. Real screen reader NOT RUN because none was installed. |
| G-1 | BLOCKED | Three engines reached public pages; full sign-in regression is blocked by the fixed origin contract. |
| G-2 | BLOCKED | Invitation family calls could not complete at the released origins. |
| G-3 | BLOCKED | Ten-case audit role and profile guard probes ran. Full named regression needs the authorized local role harness and signed-in routes. |
| G-4 | BLOCKED | Public brand samples completed. The authenticated screens and full changed-screen layout set were unreached. |
| EN-13 | PASS | on_auth_user_created on auth.users is enabled (O), calls handle_new_user, and its stored body matches 0049 after trimming outer whitespace. |

## B-5 build and runtime comparison

| Pair | Database lane | Observed |
|---|---|---|
| Repaired | 0074 | Account & Billing compiled and served Choose your plan and public sign-in pages. OwedBook production compile reached Next type validation and failed; candidate dev served its home and public sign-in pages as limited evidence. |
| Certified main | 0074 | Both compiled and served their public entry and sign-in pages. The legacy titles/wording were preserved in the evidence. |
| Alpha revisions, local only | 0074 | Both compiled after supplying the correct local Saira font fixture. Both served public pages. No deployed alpha host was contacted. |
| Repaired on old database | 0071 | The separate 0071 REST lane has zero `store_quote_set_details` functions; 0074 has one. Account & Billing served the plan page. OwedBook production failed. The old-database authenticated quote check is unreached because fixed origin checks fail and source requires provider binding before saving details. |

Public pages do not prove an authenticated database read. The two REST lanes and auth health returned HTTP 200 separately.

## Stops and recovery

- **STOP-ENV / STOP-AUTHORITY — auth origin, 13:59 Dhaka.** Both apps freeze local origins on localhost ports 3000/3001 or 3100/3101. Track 1 reserves 5600–5699 and binds 127.0.0.1. The confirmation entry could not arm under the authorized URL. Browser routing blocked the out-of-range redirect. Affected B-5 authenticated probes, lifecycle UI in C, D, parts of E, F and G. Resolution belongs to the Director and Engineer: authorize the existing local-proof origins or provide a supported isolated origin configuration, then rerun the affected checks.
- **STOP-AUTHORITY — supplied integration targets, 13:56 Dhaka.** A-7 requires local-capable fixtures for both hosted-bound harnesses and a provider-free substitute for the payment integration. No source guard was removed and no external target was contacted.
- **STOP-AUTHORITY — E-8.** Takeover reproduction was excluded. No account-takeover action was performed.
- Independent product failure T1-F-01 did not stop the database or browser checks. Main and alpha reference runs used QA-owned dependencies against matching lockfiles. The first alpha-reference builds lacked the Saira fixture and were preserved before rerunning.
- PostgreSQL initially lacked GoTrue's migrated auth columns. Ran the local auth initializer, then resumed from 0063. The first clone attempts encountered active background workers and clone ownership drift. Temporarily quiesced QA-only services, cloned, corrected clone owners and reran the affected assertions. Auth was restored and was healthy at close.
- The first profile guard probe omitted the JWT role claim. Preserved the failed assertion, supplied the same claim shape the database guard reads, and repeated. The removal fixture initially omitted its required ownership-end timestamp. Its raw database error exposed full synthetic fixture IDs in the tool result. No credentials or real identities were present, and the diagnostic is omitted from the return package. Corrected the QA fixture and retained the first attempt in local execution history.
- The completed package retains safe summaries, reproducible evidence and approved plan documents. Raw logs, executable fixture credentials, auth state, builds and dependencies remain outside the ZIP.

## Effects and closeout

- Left running by release: local containers `qa-q2-track1-db`, `qa-q2-track1-auth`, `qa-q2-track1-api`, `qa-q2-track1-api-old`, `qa-q2-track1-mail`. The initial auth container is stopped. The entry smoke container was removed on exit.
- Host loopback listeners: apps 5620, 5621, 5640–5642, 5644–5645 and QA gateways 5623–5624. Inside the closed container namespace: PostgreSQL private 5432, auth 5631, REST 5632 and 5635, Mailpit UI 5633 and SMTP 5634. Internal database port is unpublished.
- Six synthetic Auth records (five database fixtures and one direct local signup), three QA pharmacies and three fixture accounts. One local Mailpit signup message. No real email, Stripe call, shared database call, deployment, Git mutation or product repair.
- Explicit external inputs were npm registry packages and Playwright browser-engine downloads. The builds used local Inter and Saira obtained from the registry. App/API test traffic was loopback only. The QA auth service gained local SMTP configuration. Temporary role and state changes in profile and removal probes rolled back. Three separate QA database clones remain.
- Both real environment-file stats matched entry. OwedBook: 2782 bytes, 2026-11-20 09:39:50.686494145 +0600. Account & Billing: 2130 bytes, 2026-11-20 09:39:50.756806564 +0600.
- The same 11 pre-existing untracked QA ZIPs were preserved. The only new repository files are the requested untracked QAM output. Track 2 and sandbox apply were outside this run.
