# Acceptance evidence matrix

## Approved mapping


| Item | Customer ID | Track 1 | Track 2 | Closes |
|---|---|---|---|---|
| CF-01 invitations | APP-001 | D-1 to D-9, G-2 | | **DS-2, then Gate D from alpha** |
| CF-02 audit attribution | APP-002 | C-1 to C-9 | T2-2, T2-5 | Isolated at Q2; alpha after 0072 on DEV |
| CF-03 dates | APP-003 | F-5 | T2-1 | OwedBook at Q2; Account & Billing under Track 2 |
| CF-04 brand surfaces | usability 1 | F-8 | | Titles at Q2; email and Stripe names at Gate D |
| CF-05 email threading | usability 2 | D-2 | | Per ruling D-6 |
| CF-06 invitee names | usability 3 | E-1 to E-6, F-3 | | Q2 |
| CF-07 added-pharmacy details | usability 4 | B-5 | T2-2, T2-3, T2-4, T2-6 | **Track 2 only** |
| CF-08 denial and lost access | usability 5, 6 | F-1, F-2, G-3 | | Q2 |
| CF-09 removal in OwedBook Billing | usability 7 | F-4, at database level | T2-5 | Track 2 for the real journey |
| CF-10 invitation history | usability 8 | F-3 | | Q2 |
| CF-11 duplicate rows | usability 9 | C-4, C-5, C-6 | T2-2, T2-5 | Isolated at Q2; alpha after 0072 on DEV |
| CF-12 accessible controls | usability 10 | F-9 | | Q2 |
| CF-13 stale errors | usability 11 | F-7 | T2-2 for the add form | Registration at Q2; add form under Track 2 |
| CF-14 Finish signing in | UX-001 | F-6, G-1 | | Q2 |
| CF-15 two observations | usability 12 | none: intended | | Recipe update |


## Resume evidence beside a01

| ID | a01 | a02 | New evidence |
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
