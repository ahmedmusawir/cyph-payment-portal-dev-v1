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


## Track 1 check evidence

| ID | Status | Observation |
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
