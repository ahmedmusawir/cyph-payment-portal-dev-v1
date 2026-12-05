# Q2 Track 1 — resume return a02

**Decision requested:** QA Lead adjudication of Q2 Track 1.

**T1-F-01 remains Candidate High.** OwedBook's production build fails on the `cleanName` route export. Every resumed OwedBook application observation used dev mode under the release ruling. Account & Billing used a production build.

**T1-F-02 — dev-mode log privacy finding.** The OwedBook dev access logger attempted to emit a token-bearing confirmation query. The QA sink masked the query before storage. Production logging remains unverified.

Resumed at the released localhost origins on 3 December 2026. Both 3100 and 3101 were free at entry. Returned 2026-12-03T15:11:12+06:00. **37 check rows updated: 11 ADJUDICATE, 4 BLOCKED, 1 FAIL, 18 PASS, 3 RECORDED.** The 18 other check rows retain their a01 disposition. The a01 package and records are preserved unchanged.

## Outcomes beside a01

| Check | a01 | a02 | New evidence and remaining scope |
|---|---|---|---|
| A-5 | BLOCKED | PASS | Account & Billing production and OwedBook dev-mode browser output scanned clean. All three planted files were caught in both. OwedBook production remains subject to T1-F-01. |
| A-7 | BLOCKED | BLOCKED | Carried to Track 2 by release. No integration harness was redirected to a hosted target. |
| B-5 | FAIL | ADJUDICATE | Signed-in pages loaded in repaired, certified-main, alpha-reference and 0071 pairs. OwedBook was dev mode. The 0071 Account & Billing quote returned 409 with a synthetic subscription. The detail RPC is absent; the early synthetic-subscription refusal leaves the migration-specific quote behavior unproven. |
| C-3 | BLOCKED | ADJUDICATE | OwedBook dev mode showed removed/restored audit records. A rollback-only transfer-state fixture separated seller/buyer markers. Replacing the owner preserved successor read access and refused the old owner. The restored pharmacy has one distinct source removal event. Paid transfer/re-add remains unproven. |
| C-4 | BLOCKED | PASS | OwedBook dev mode showed Pharmacy added to the first-pharmacy Store admin and omitted the checkout outcome. Owner saw Registration completed. Fixture included synthetic stored audit rows. |
| C-5 | BLOCKED | ADJUDICATE | OwedBook dev mode showed default outcome rows and expanded internal steps for nine synthetic scenarios. Ten stored fixture rows remained ten. Distinct remove and remove-again fixtures legitimately produced two scheduling outcomes. Evidence concerns rendering, with no provider lifecycle. |
| C-6 | BLOCKED | RECORDED | OwedBook dev mode hid processing steps by default and expanded the paired outcome. Both viewers could load older rows. A controlled SQL cursor reproduced request/outcome separation across a page edge, as the known limit. |
| C-7 | BLOCKED | ADJUDICATE | OwedBook dev mode showed the recorded requester and generic billing/scheduler system labels for synthetic events. Real local invitations were sent and accepted; the complete five-origin Who comparison was not established. |
| C-8 | BLOCKED | PASS | OwedBook dev mode showed the filter, older-page button and category filtering for Owner and Store admin. Three browser timezone settings displayed the same audit instant with local labels. |
| D-1 | BLOCKED | ADJUDICATE | OwedBook dev-mode hosted fallback created and sent one invitation to local Mailpit, refused immediate resend and revoked the invitation. The full hosted accept/decline comparison to certified main remains open. This does not close APP-001. |
| D-2 | BLOCKED | PASS | OwedBook dev mode sent all four dedicated cases to the loopback capture receiver. Pharmacy, role and inviter attribution appeared; each message had one HTML anchor. Addresses and links were masked before evidence was written. |
| D-3 | BLOCKED | PASS | OwedBook dev mode: three plain loads yielded no session. First click produced a session. Reusing the link landed at link-expired with no session. |
| D-4 | BLOCKED | PASS | OwedBook dev mode: old/new and new/old replacement orders verified; old link reached recovery and newest could sign in with the invitation still pending. Separate GoTrue lane with a two-second TTL produced a session for the immediate control and rejected a delayed verification. The TTL proof is service-level. |
| D-5 | BLOCKED | PASS | OwedBook dev mode: different signed-in identity received 404 for the invitation. Revoked link did not yield pharmacy membership. |
| D-6 | BLOCKED | PASS | OwedBook dev mode: blocked address used zero attempts and sent nothing. Immediate resend refused, five claims exhausted the cap, expired invitation returned 410. Spacing between allowed sends used a local database timestamp fixture. |
| D-7 | BLOCKED | PASS | OwedBook dev mode observed failed/unconfirmed/unconfirmed for refused, server error and timeout; five distinct claim keys observed in memory. Controlled UI responses showed the two correct messages. |
| D-8 | BLOCKED | PASS | OwedBook dev mode escaped HTML-like input and folded the newline in the captured message. All six live build-info configurations reported the expected transport word. |
| D-9 | NOT RUN | FAIL | OwedBook dev mode access logger attempted to log sign-in query material on 18 observed confirmation GET records across the checked logs. The QA sink masked it before storage. T1-F-02, dev scope only. |
| E-1 | BLOCKED | ADJUDICATE | OwedBook dev-mode profile save reached the database and auth header, then rendered the saved name. Dedicated invitation inviter attribution and prior audit rename observations were exercised, but the same renamed person was not verified across every surface. |
| E-3 | BLOCKED | BLOCKED | Local direct signup and dedicated invited first sign-in each produced a matching trigger profile. Owner registration creates its owner account after payment; that path is outside this local-only track. OwedBook invitation evidence is dev mode. |
| E-4 | BLOCKED | PASS | OwedBook dev mode after a single injected local Auth PUT failure: profile updated, header stale, warning visible. The next Save updated the header and retained the name. |
| E-5 | BLOCKED | PASS | OwedBook dev mode gave 422 for extra fields, 401 signed out and 403 for the other app origin. |
| E-7 | BLOCKED | RECORDED | Separate local auth: default, email-provider-off and auto-confirm configurations returned 200 and left the new address pending with the profile unchanged. Confirming the new controlled address alone redirected but left the old email. Full downstream OwedBook and independent no-confirm semantics were not established. |
| E-8 | BLOCKED | BLOCKED | The requested takeover sequence was outside the executable safety boundary. The second QA service was used for ordinary controlled email and profile checks only. No takeover outcome inferred. |
| E-9 | BLOCKED | RECORDED | Separate local auth accepted all three signup cases. Profile stored 5000 characters, a seven-character name including a control character, and null respectively. Downstream OwedBook display of all three exact second-lane records remains unproved. |
| F-1 | BLOCKED | ADJUDICATE | OwedBook dev mode denied all four main typed admin/billing addresses to Member in three engines and withheld the store name. Store-admin access to a different pharmacy was refused; added detail/invite checks covered Member, removed Member and signed out. Full menu and every role-route permutation remains open. |
| F-2 | BLOCKED | PASS | OwedBook dev mode: empty notice shown for never-invited and after real local fixture membership removal. Delayed failing browser scope request was intercepted locally; the notice stayed absent while loading and after failure. |
| F-3 | BLOCKED | PASS | OwedBook dev mode: invitation history and People with access copy observed on the correct route. Accepted history and the address count were checked before and after a local membership fixture change; exact results are in staff-history.jsonl. |
| F-4 | BLOCKED | PASS | OwedBook dev mode rendered the scheduled-removal line once for database-level state. The schedule fixture was restored. This was not a billing journey. |
| F-5 | BLOCKED | ADJUDICATE | OwedBook dev mode showed 08:58 UTC, 00:58 PST and 14:58 GMT+6 for the same audit instant in three browser timezone settings. Full changed-screen first-paint/no-flash matrix remains open. |
| F-6 | BLOCKED | PASS | OwedBook dev mode and Account & Billing production displayed Finish signing in, one keyboard-focusable Sign in button and explanatory text in all three engines, with zero automatic POSTs on render. |
| F-7 | BLOCKED | PASS | Account & Billing production: in all engines no Owner field was available before hydration. After validation, correcting the first field reduced errors from 5 to 4 and retained typed text; Pharmacy reached, with one edit reducing 8 errors to 7. No checkout step was used. |
| F-9 | BLOCKED | ADJUDICATE | Captured name/state for sign-in buttons, audit checkbox, owner declaration and Send invitation control; keyboard focus verified on confirmation. Full changed-control accessibility matrix remains open. Real screen reader NOT RUN because none was available. OwedBook observations are dev mode. |
| G-1 | BLOCKED | ADJUDICATE | Browser password sign-in and logout completed 5/6 app-engine cases, magic-link session 6/6, and ordinary cross-app billing handoff 3/3. OwedBook ran in dev mode; reference and detailed browser evidence attached. |
| G-2 | BLOCKED | PASS | OwedBook dev mode exercised the dedicated invite family with local sender. Accept, decline and revoke ran in all three engines; resend preceded accept. No real inbox delivery asserted. |
| G-3 | BLOCKED | BLOCKED | OwedBook dev-mode access, guard, limits and audit scoping evidence expanded. Full CR-01 to CR-06, AC-F01 and AC-H03 harness coverage remains unproved. A-7 was explicitly moved to Track 2. |
| G-4 | BLOCKED | ADJUDICATE | Eight signed-in candidate pages at 375 px returned HTTP 200 without document horizontal overflow. Public title samples were carried forward from a01. Remaining changed-screen layout/viewport coverage is open. OwedBook samples are dev mode. |

**Carried forward:** A-1 PASS, A-2 PASS, A-3 FAIL, A-4 PASS, A-6 PASS, B-1 PASS, B-2 PASS, B-3 PASS, B-4 RECORDED, C-1 PASS, C-2 PASS, C-9 RECORDED, E-2 PASS, E-6 RECORDED, E-10 PASS, E-11 PASS, F-8 PASS, EN-13 PASS.

## B-5 signed-in observations

| Pair | OwedBook dev mode | Account & Billing production | Database |
|---|---|---|---|
| Repaired | Signed-in My Stores | Signed-in Your account and Your subscription | 0074 |
| Certified main | Signed-in My Stores | Signed-in Your account | 0074 |
| Alpha revision, local export | Signed-in My Stores | Signed-in Your account | 0074 |
| Repaired on old database | Signed-in My Stores | Signed-in Your account. First quote request gave 409 using a synthetic subscription. | 0071 |

The old-database quote stopped before a provider call and before the details RPC. The missing 0073 function was confirmed independently. No provider key was supplied and no paid flow was implied.

## Bound identity and closeout

| Repository on qa/customer-feedback-01 | Commit | Existing untracked QA ZIPs | .env.local bytes | Modified time |
|---|---|---:|---:|---|
| OwedBook | `f2d1b4c3bc2f179045e11598d5d195a5f0202402` | 0 | 2782 | 2026-11-20 09:39:50.686494145 +0600 |
| Account & Billing | `5d4c4fd0b10809d7749dbdb3a44488407ca03c0f` | 11 | 2130 | 2026-11-20 09:39:50.756806564 +0600 |

The real .env.local values were never read. Account & Billing's only new repository output is the authorized untracked QAM material. a01 archive SHA-256 `1fca721ea89fceca7b8d37f0686e70bafbc4d22c8508a4be0c5587530f4ae803` was verified. The original plan copies and SHA-256 records are included through the baseline reference members.

- Both app ports remain bound to loopback. Candidate OwedBook was restored to hosted transport. Account & Billing remains production. Services use the existing isolated namespace and loopback gateways; no app bound 3000 or 3001.
- Running QA containers: qa-q2-track1-auth, qa-q2-track1-auth2, qa-q2-track1-api-old, qa-q2-track1-api, qa-q2-track1-mail, qa-q2-track1-db. The second auth lane was restored after the short expiry and settings probes. The local default-auth wiring now has the released site/redirect origins and the regular authenticated principal role.
- Fixture counts at close: QA a02 Auth records: 22; QA a02 dedicated invitation rows: 19; QA Resume pharmacies: 2. Mailpit retained 12 local messages in the listed page. Captured sender bodies, tokens and delivery keys were held in memory and masked for release evidence. Its HTTP receiver was stopped after the invitation cases.
- The checkout worktrees were preserved. No Stripe command/provider call, shared database request, real email, deployment, sandbox apply or repair. No E-8 takeover steps were executed.

## Instrument corrections and evidence boundaries

1. Corrected the QA fixture's one-admin-per-pharmacy assignment, and reused existing synthetic stores without triggering a second identity insert. Corrected GoTrue role/origin wiring, then used fresh recipients to re-run invitation acceptance. a02 evidence keeps the initial nonconforming auth role observations separate.
2. Fixed the registration probe to wait for the hydrated field after normal plan navigation. Browser tasks record literal text and states only. The WebKit password retry preserved the first attempt. The first handoff locator selected Add Pharmacy; the corrected locator selects Billing, and both observations are retained. Browser faults and injected send failures were controlled local fixtures.
3. The header-failure observation was synchronized with the route response. The corrected probe shows profile=true/header=false immediately after the injected fault and true/true after the next Save.
4. The ordinary local proof work remains distinct from provider journeys and is incomplete wherever the test requires payment, hosted credentials, a real inbox, full screen-reader evidence, a production OwedBook build or the excluded takeover sequence.
5. The manual review package contains only indexed release documents, old baseline evidence and reviewed QA receipts. No raw browser session, real-like test token, captured unmasked message, env file or dependency tree is included.
