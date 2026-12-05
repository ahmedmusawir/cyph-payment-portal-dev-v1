# Review of Engineering Return 03, and Q2 Plan Version 2 — `CUSTOMER_FEEDBACK_RWO_01`

**From:** the QA Lead · **To:** the Director · **Date:** 3 December 2026
**Reviewed:** `CUSTOMER_FEEDBACK_RWO_01_ENGINEERING_RETURN_03.zip` against the recorded rulings and my six remaining blockers
**Status:** corrected-return review and plan only. Nothing was run. Q2 is not released. No certification.

---

# Part One — The verdict

## 1. Your three questions

**1. Are the patches ready to establish a committed repair candidate?**
**Yes, on my reading, after three short things that could still change the code.** I found no defect in Return 03 that needs another engineering return.

| Before you commit | Why it comes first |
|---|---|
| **W-1.** One read-only answer from the Engineer on who writes the profile table (section 4.1) | If a legitimate writer is blocked by the new guard, migration 0074 changes |
| **P-1.** Your disposition on renames (section 4.5) | If you want renames recorded now, that is a trigger in 0074 |
| **P-2.** Your choice on the payment-proof route (section 4.4) | Only option B changes code. Options A and C do not |

Once those are settled and nothing changed, the two Return 03 patches are the candidate.

**2. What corrections remain necessary?**
**None in the code, as it stands.** Every ruling is implemented as ruled, as far as reading can show. What remains is W-1 above, your open dispositions, and the entry conditions for Q2.

**3. Which remaining checks belong in Q2 rather than another engineering return?**
Everything that needs a running app, a full sign-in service, a browser, or the repositories themselves. The list is section 5. None of it justifies another return cycle.

## 2. Integrity

| Check | Result |
|---|---|
| ZIP fingerprint | `d9dae3d2ea9915e2a8b7f69a4bce8d12eaa74f780337bf670598a09c6f9ed670`. Matches the figure the Architect verified |
| Account & Billing patch | `6d4f681e4929e23d7f2ef1073ae1b3490f070c75d385f2ae00842b354779473b` |
| OwedBook patch | `8d8f60c23879b998f3654d1c8c5f5f4311bea5c1f01279652ab35edf4ac87077` |
| Sizes, counted by me | Account & Billing 27 files, +806 −36. OwedBook 46 files, +22145 −79. Most OwedBook lines are the regenerated test data file |
| Package index | All 45 package files match their listed fingerprints |
| Baseline binding, partial | 11 of the 13 changed files I hold match the patches' starting points. The other two were changed by the November repair round, as before |
| Baseline binding, full | Not proven by me. Proven when `git apply --check` passes on your two mains |
| Secrets | Two secret-shaped strings in the OwedBook patch. Both are the planted test canaries (`…CANARY7f3a9`). No real key, token or inbox |
| Activation diff file | Every added line in the diff file is present in the patch's migration 0073. The 0070 side I cannot check; I do not hold that file |

**Evidence level.** 569 OwedBook tests, 635 Account & Billing tests, 93 database checks, all reported passing, with per-test listings and exit codes. All unit-level or database-level. No browser, no payment provider, no real email, no shared database. It is the Engineer's evidence until Q2 repeats it.

## 3. The six blockers from my Return 02 review

| Blocker | Ruling | Return 03 | My reading |
|---|---|---|---|
| RB-1 re-add discards typed details | Option A | The restore branch now stores what the Owner typed; an older build that sends nothing leaves stored values alone | **Closed on reading.** Six assignments, each replacing a stored value only when the quote carries one. Three database cases |
| RB-2 purchase without details | Fail closed | Any failure to save details returns no price and no quote. Message says nothing was charged | **Closed on reading.** See 4.3 |
| R-1 removed pharmacy audit | Owner only | The Owner's scope now covers every pharmacy record of that account, live or not | **Closed on reading.** See 4.2 |
| R-2 checkout rows for Store admin | Exclude | One condition on the Store admin branch | **Closed on reading** |
| RB-5 "Your name" | Answer and fix | The gap was real: a person could rewrite the email on their own profile row. Demonstrated, then closed with a write guard | **Closed on reading, with W-1 open.** See 4.1 |
| RB-6 payment proof | Diff, routing read | Diff supplied. Routing assessment supplied. One new problem found | **Not closed. It cannot be closed by engineering.** See 4.4 |

## 4. The five challenges you asked for

### 4.1 The profile write guard

**What it is.** A trigger that runs before every update of a profile row. For a customer session it refuses a change to email or ID, and refuses a name outside the rule. Service, sign-up and migration writes are not restricted.

**What holds, on reading**
- It only rejects. It never rewrites a value.
- It fires on updates only. Creating a profile row is untouched, so sign-up cannot be blocked by it.
- The sign-in service and the server's service identity carry no customer session, so they pass straight through.
- The name function itself runs inside a customer session and still passes, because it changes only the name and meets the rule.
- A superadmin keeps the email edit the existing policy gave them.

**What nobody has shown yet: W-1**

The Engineer tested the guard against attacks. He did not list the legitimate writers. I need one read-only answer:

1. Every place in both repositories and in migrations 0001 to 0071 that inserts or updates a profile row, and the kind of session each runs under.
2. How a profile row comes to exist at sign-up, at first sign-in from an invitation, and at registration. He reports "the local database has no sign-up trigger". I need to know whether that trigger lives in the migrations at all, or only on the hosted projects.
3. Whether anything copies a changed sign-in email into the profile row, and under which session.
4. Whether the build now deployed on alpha, or the certified build on `main`, makes any customer-session profile write. Migration 0074 lands on shared DEV, so those builds meet the guard the moment it is applied.

If the answer to item 2 is "only on the hosted projects", that is a second finding: a database built from the migrations would not behave like DEV, and QA's isolated stack would need that trigger supplied.

**Small gap, accepted:** a direct write may store a name with doubled inner spaces, where the function would collapse them. Cosmetic. Not worth a change.

**For the DEV apply sheet, later:** DEV's own triggers and grants on the profile table were not read. They must be read before 0074 is applied there.

### 4.2 Removed-pharmacy audit visibility and account boundaries

**What changed.** For the Owner, the audit read now takes every pharmacy record whose account is the Owner's account. The "live only" condition is gone on that branch alone.

**What holds, on reading**
- The account comes from the pharmacy the caller entered through, and the caller must own that account. Nothing is taken from the browser.
- The Store admin branch is still tied to the one pharmacy they manage, and entry still requires that pharmacy to be live.
- A transfer never moves a record between accounts. The seller keeps the old record; the buyer gets a new one. So each side sees only its own record's rows. Both directions are in the database checks.
- A pharmacy-less operation is matched by its own ID and account.

**Limits I want you to know**
- **An Owner with no live pharmacy at all cannot open the audit log.** Entry still needs one live pharmacy. So if an Owner's last pharmacy is removed, they cannot see that removal. Existing behavior, not introduced here. I recommend you accept it for this release.
- **Page boundary.** The page loads 50 rows. A step and its headline can fall either side of the edge until "Load older events" is pressed. Existing behavior. Q2 records it; I will not fail on it.

**For Q2:** the transfer both ways, an Owner replaced on the same account, a pharmacy removed and added back, and a person who is Owner of one account and Store admin in another.

### 4.3 Re-add details, and failure before payment

**Re-add.** As ruled. The comment in the migration says why the per-field rule is safe: the save step writes all six values or none. Q2 checks it on the real screens.

**Failure before payment.** I read the code path:
- The quote is priced, then the details are saved. If the save fails for any reason, the function throws and returns nothing. The browser never receives a quote ID, so it has nothing to confirm.
- "Nothing was charged" rests on a stated fact: the quote step only reads from the payment provider. The first call that creates an invoice comes later, after a confirmation. The unit tests record every charge-type call and assert none across eight failure cases.
- A quote left behind holds no NPI. The hold is created at confirmation. The quote expires after 15 minutes.

**What Q2 must add.** Those are unit and database proofs. Q2 must try, in a browser, to reach the payment step without stored details: a replayed request, a stale quote ID, a second tab, the back button.

**Consequence you already accepted:** if the Account & Billing build takes traffic before migration 0073, every add-pharmacy attempt is refused at the first step. Visible, and free. It makes the order a hard Gate D step.

### 4.4 The payment-routing assessment

**It is a good piece of read-only work, and it changes my plan.**

**What it establishes**
- One handler, in Account & Billing. Alpha has a registered endpoint. Local builds use a forwarding listener. On one shared sandbox, an event made by one environment is delivered to the others. That is finding F02, now explained.
- Registration, renewal and subscription events for an unknown account are recorded in the receiver's event ledger and then closed as "foreign". No business data changes.

**The new problem (the Engineer's P-3)**
- An add-pharmacy invoice does not carry the marker that says which database it belongs to. The handler's branch for it does not check environment at all.
- So a paid add made by QA on the shared sandbox would be delivered to alpha, written to DEV's event ledger, answered with a failure, and retried by the provider with no end. DEV's ledger keeps an unfinished row. The same happens in the other direction.
- No pharmacy, account or subscription is changed by it. But "a QA event cannot change DEV" is **not true** for the event ledger.
- This is an existing defect in the certified product, not something this repair introduced. I am recording it as a new open finding. It needs your ruling on when it is fixed.

**What it could not determine, and only you can:** which endpoints are registered today; whether any listener is running; alpha's delivery health; which sandbox account QA would use; the revision on alpha.

**A consequence the assessment does not spell out.** Account & Billing reads the payment provider just to draw its dashboard, its billing page, and the add-pharmacy price. So without a provider connection, QA cannot exercise those screens live at all. That covers most of the customer's date finding, the added-pharmacy form, and the fail-closed path as a user sees it. The routing question therefore blocks more than one paid add.

**Your options**

| Option | What | For | Against |
|---|---|---|---|
| **A (recommended)** | A separate sandbox for QA: its own keys, its own catalogue, its own listener | Nothing QA does can reach alpha or DEV. Live Account & Billing screens and a real paid add before deployment. Solves F02 for every later module | One-time setup by you. The Engineer prepares the catalogue values |
| B | Add the database marker to the add-pharmacy invoice and classify by it | Fixes the defect at its root | Changes payment and webhook code. Its own ruling and its own QA. Not in this candidate |
| C | No provider-backed check before deployment. Prove it at Gate D on the throwaway account | No setup | The first real paid add on a rewritten activation function happens on shared DEV, beside the customer tester's data. The certificate must say so |

**Why A over C.** Migration 0073 replaces the activation function for everyone on DEV. If it has a fault that only a real payment exposes, option C finds it on the database the customer tester is using.

**I will not defer this silently.** Under option C the certificate will read PASS WITH KNOWN RISK, name paid activation as unproven, and make it a must-pass at Gate D before anyone is told the release is ready. Section 9 is that rule in full.

### 4.5 Renames and audit history

**AWAITING DIRECTOR DISPOSITION. Not accepted by me. Nothing was built.**

- A name change writes no audit row.
- The audit log looks names up when the page is read. After a rename, every past row shows the new name. The Engineer proved it: a past row that read "Olive Owner" then read "Olivia Renamed".
- A Store admin sees names only. Two people with the same name cannot be told apart in their view. An Owner also sees the email, and the email is now protected by the guard.
- So a person can rename themselves to match someone else, and a Store admin reading the log could be misled. An Owner could not, because of the email.

| Option | What |
|---|---|
| 1 | Record each rename as an audit row, visible to the account Owner. One trigger. Past rows still show the current name, but the change is traceable |
| 2 | Freeze the name on each audit row when it is written. Larger. Changes what the audit stores |
| 3 | Accept as a known limit for alpha; decide before production |

**My recommendation:** option 3 now, option 1 before production. Reason: the name field did not exist for invitees before this repair, the email anchor is now protected, and option 1 inside this candidate means another change to 0074 and its checks. If you prefer option 1 now, say so before you commit.

## 5. What belongs in Q2, not in another return

| # | Check | Why it is Q2's |
|---|---|---|
| Q-1 | Diff `store_add_activate` between 0070 and 0073 from the repository itself | I cannot see 0070. The Executor can |
| Q-2 | Diff both audit functions between 0071 and 0072 | Same reason |
| Q-3 | The profile guard on a full stack: sign-up, first sign-in from an invitation, registration, a sign-in email change, a server-side update, a superadmin edit | Needs the real sign-in service |
| Q-4 | R-1 and R-2 on real screens, every viewer, including the transfer and the two-role person | Needs the apps |
| Q-5 | Reaching payment without stored details, by browser tricks | Needs a browser |
| Q-6 | `apbm007b-store.itest.ts`, edited but not run | Needs a server and a database |
| Q-7 | Both older builds against a database with all three migrations | Needs builds and the alpha revision |
| Q-8 | Everything browser, keyboard and screen reader | Never run by engineering |
| Q-9 | The real invitation email in a real inbox | Your session (DS-2) |
| Q-10 | Provider-backed screens and journeys | Blocked by F02 until you choose |

## 6. Decisions and actions I need from you

| # | Item | My recommendation |
|---|---|---|
| P-1 | Rename audit | Accept for alpha as a named known limit. Record renames before production |
| P-2 | Payment-proof route | Option A, a separate QA sandbox |
| P-3 | The add-pharmacy event defect | Record as an open finding now. Fix in its own bounded change after this release, unless you choose option B |
| P-4 | Support correction for the customer tester's second pharmacy | A Gate D step. You decide who supplies the details |
| L-1 | Owner with no live pharmacy cannot open the audit log | Accept for this release |
| W-1 | Release the read-only writer inventory to the Engineer | Release it. Prompt in the companion file |
| A-1 | The revision running on alpha | One read by you of alpha's build-information address |
| D-17 | Engineering walkthrough before Q2 | Stands. It needs the committed candidate and a running local build |

---

# Part Two — Q2 Plan, Version 2

Replaces the Q2 plan in my Q1 review of 2 December. Scope is now what was actually built: three migrations, two changed API routes, one new API route, a changed guard, a rewritten activation function.

## 7. Three tracks

| Track | What | Can it start when Q2 is released? |
|---|---|---|
| **1. Isolated** | Everything that needs no payment provider | **Yes.** On a local stack that shares nothing |
| **2. Provider-backed** | Live Account & Billing screens that read the provider; a paid add; removal and undo; re-add | **No. BLOCKED by F02** until you choose an option in 4.4 |
| **3. Director sessions** | The engineering walkthrough; the real-inbox invitation | When you schedule them |

**The isolated stack**, as the Engineer proposed and I endorse: a local database built through migration 0071 with seed, then 0072 to 0074; the sign-in service and the data API against it; a local mail sink; QA builds of both apps. Servers run with their clock in UTC. All images are already on your machine.

## 8. Track 1 — isolated

### Part A — Candidate and static

| ID | Check | Pass when |
|---|---|---|
| A-1 | Both `qa/customer-feedback-01` heads equal the bound SHAs; trees clean | Exact |
| A-2 | Path-by-path diff against each verified main | Only the declared files. The declared API, guard and migration changes, and no others. No pricing file, Stripe call, proxy, deploy file, lockfile or migration 0001 to 0071 touched |
| A-3 | Suites, typecheck, lint, build, both apps, QA-controlled install | All pass. Counts from this run |
| A-4 | Function-body diffs: `store_add_activate` 0070 to 0073; `admin_audit` and `audit_detail` 0071 to 0072 | Only the declared lines differ |
| A-5 | Browser-file scan with planted violations, both builds | Clean; every planted file caught |
| A-6 | Secret scan of builds and all evidence | Nothing real |
| A-7 | `apbm007b-store.itest.ts` and the row-security harness, on the isolated stack | Pass, or each failure explained |

### Part B — Three migrations

| ID | Check | Pass when |
|---|---|---|
| B-1 | Fresh build through 0071; ledger and checksums recorded | Clean |
| B-2 | For each of 0072, 0073, 0074: injected fault; forward apply; apply again | Whole rollback; applies; second run changes nothing; ledger 74 |
| B-3 | Stored audit rows before and after all three | Same count and checksum |
| B-4 | Out-of-order cases: 0073 without 0072; 0074 without 0073 | Recorded. Each applies or refuses cleanly |
| B-5 | Four builds against the migrated database: repaired; certified `main`; the alpha revision; repaired against a database stopped at 0071 | Each loads and reads sensibly. The repaired Account & Billing on 0071 refuses add-pharmacy at the first step |

### Part C — Audit (0072)

| ID | Check | Pass when |
|---|---|---|
| C-1 | Tenancy: Owner A, Owner B, a foreign Owner, Store admin on own and on another pharmacy, Member, signed out, a person who is Owner in one account and Store admin in another | Refusals unchanged. No row of another account anywhere |
| C-2 | Fields per viewer | Owner: all ruled fields. Store admin: requester name only, no email, no error code, no checkout row |
| C-3 | R-1: removed pharmacy; transferred pharmacy, both sides; removed then added back; Owner replaced on the account | Owner sees their own records' history including "Store removed" once. Neither side of a transfer sees the other's |
| C-4 | R-2: Store admin of a first pharmacy | No checkout rows; "Pharmacy added" listed; nothing else missing |
| C-5 | One row per customer action in the default view: registration, add, removal, undo, removal again, unpaid add, expired add, re-add, period-end removal | One listed row each; steps only with the box ticked; stored count never lower |
| C-6 | Step and headline together, every viewer, and across a page edge | Never a step without its headline in the same view. The page-edge case recorded as the known limit |
| C-7 | Who column: Owner-started operation; provider event; scheduler step; invitation; delegation | Each reads as ruled. No person invented |
| C-8 | Paging, limits, filters, local times | Unchanged |
| C-9 | Owner whose only pharmacy is removed | Recorded as limit L-1 |

### Part D — Invitation email

| ID | Check | Pass when |
|---|---|---|
| D-1 | Hosted path, default settings: invite, resend, revoke, accept, decline | Identical to the certified build. **Recorded as "unchanged fallback". Does not close APP-001** |
| D-2 | Dedicated path, captured sender: Member; Store admin; Member invited by a Store admin; inviter with no name | Pharmacy, role and inviter named. One anchor link. Plain-text address as ruled |
| D-3 | Link lifecycle on the local sign-in service: three plain page loads, then the button | Loads use nothing; button signs in once; second press refused |
| D-4 | Replacement in each order; expiry with a short lifetime set locally | Old link lands on the recovery page; invitation still waiting; inviter never left guessing |
| D-5 | Recipient binding: opened while signed in as someone else; revoked before opening | No access gained |
| D-6 | Limits and guards: five sends, spacing, blocked address, not pending, expired | Refused as today; a blocked address uses no attempt and mints nothing |
| D-7 | Failures: refused, unconfirmed, timeout; two real claims give two different keys | Inviter sees the right one of the two messages |
| D-8 | Hostile names; transport word in build information under six settings | Nothing breaks; no key exposed |
| D-9 | All logs from Part D | No address, token or link |

### Part E — Profile name and guard (0074)

| ID | Check | Pass when |
|---|---|---|
| E-1 | Save a name; header, people lists, audit, invitation email | Shown everywhere it should be |
| E-2 | Direct writes to own row: email, ID, long name, blank, control character, valid name | First five refused; valid allowed, own row only |
| E-3 | Legitimate writers from W-1, each one, on the full stack: sign-up, invitation first sign-in, registration, sign-in email change, server update, superadmin | None blocked |
| E-4 | Second save fails | Name saved; page says the header is behind; Save repairs it |
| E-5 | Request with extra fields; signed out; another site's request | Refused |
| E-6 | Rename, then read old audit rows as Owner and as Store admin | Recorded exactly as seen, against your P-1 disposition |

### Part F — Screens that need no provider

| ID | Check | Pass when |
|---|---|---|
| F-1 | Member on every admin and billing address in OwedBook, by menu and by typed address; plus Owner, Store admin own and other, removed Member, signed out | Member sees the denial with a way back; nothing new revealed in the frame; others unchanged |
| F-2 | No-pharmacy dashboard: removed Member, never-invited, loading, failed read | Explanation only in the true empty case; AC-F01 still passes |
| F-3 | People page: invitation history wording; email once; delivery messages | As ruled |
| F-4 | OwedBook Billing with a removal scheduled, set at database level | Line shown. **Labelled "database-level state"** |
| F-5 | Dates on OwedBook screens and the audit log; three browser zones; server in UTC; first paint | Same day and time; no flash; no warning |
| F-6 | "Finish signing in" page, both apps | Heading and "Sign in" button unchanged; explanation present; nothing automatic |
| F-7 | Registration Owner and Pharmacy steps: stale-error rule; typed-before-load probe; three engines | As ruled |
| F-8 | Tab titles, both apps | Brand present; one pattern on the sign-in pages |
| F-9 | Accessible tree, keyboard and a real screen reader on every changed control | Label and state announced, not "on" |

### Part G — Regression

| ID | Area | Why |
|---|---|---|
| G-1 | Full sign-in matrix, three engines | Sign-in pages edited; a new link type reaches the confirm route |
| G-2 | Full invitation family, three engines | Sending function edited |
| G-3 | Roles, limits, isolation: CR-01 to CR-06, AC-F01, AC-H03 with its new expected result | Guard changed; audit scope changed |
| G-4 | Brand and layout spot set on every edited screen | New text on several screens |

## 9. Track 2 — provider-backed. BLOCKED by F02

**Nothing in this track runs until you choose option A, B or C in section 4.4.**

| ID | Check | Pass when |
|---|---|---|
| T2-1 | Account & Billing dashboard, billing page and removal dialog, live | Dates agree with OwedBook and the audit log in three zones |
| T2-2 | Add a pharmacy with details: quote, three consents, pay; Settings afterwards | Paid once; activated once; details shown; audit credits the Owner |
| T2-3 | The add-pharmacy family: quote expiry and refresh, decline, bank challenge, abandon, resume, repeated confirmation | Exactly-once holds; prices identical to the certified build |
| T2-4 | Fail closed, live: database stopped at 0072 | Refused at the first step; no invoice exists at the provider afterwards |
| T2-5 | Schedule a removal; undo; schedule again | One listed audit row each; OwedBook Billing agrees |
| T2-6 | Re-add a removed pharmacy with new details; and one that had none | Typed details stored; same record returns |
| T2-7 | Role refusals on the quote route: Store admin, Member, signed out, another account's Owner | Refused |
| T2-8 | Event ledger after the track | Every event finished. No unfinished row anywhere |

**How each option changes this track**

| Option | Where Track 2 runs | What the certificate can say |
|---|---|---|
| A | Before deployment, on QA's own sandbox | Paid activation proven before deployment |
| B | After a separate payment-code change is certified | Not in this release |
| C | At Gate D, on the throwaway account | **Paid activation with details, live Account & Billing dates, removal and re-add: NOT PROVEN before deployment** |

**The rule under option C.** I will not record any Track 2 row as passed from database-level or stubbed evidence. The certificate will be PASS WITH KNOWN RISK at best. It will list every Track 2 row by ID as unproven. Gate D will carry each as a must-pass. The release is not called ready, to the customer tester or anyone, until those rows pass on alpha. If any fails there, the activation function is restored from migration 0070 and the release is pulled.

## 10. Track 3 — Director sessions

| ID | Session | Needs |
|---|---|---|
| DS-1 | Engineering walkthrough, before Q2 by ruling D-17 | The committed candidate; a running local build; a database with the three migrations |
| DS-2 | Real inbox: one Member and one Store admin invitation from a QA build | Transport setting on; a send-only mail key on your machine; two inboxes you name; tracking confirmed off; up to four sends |

**APP-001 closes only on DS-2 and again from alpha at Gate D.** Captured content is "content verified, not delivered".

## 11. Permitted effects, for your release

Nothing here is released by this document.

| Effect | Where | Ceiling |
|---|---|---|
| Build and destroy the local stack | Your machine, localhost only | As needed |
| Migrations 0072 to 0074 | Local stack only | As Part B needs |
| Synthetic accounts, pharmacies, invitations, sessions | Local stack only | As needed |
| Short link lifetime | Local sign-in service only | Restored after D-4 |
| Real invitation emails | DS-2 only | 4 |
| Anything on a payment sandbox | **None until Track 2 is released** | 0 |

**Never, in Q2:** shared DEV; SCRATCH, unless you release it by name; alpha; the customer tester's account; your rehearsal account; any existing tenant; a deployment; a dashboard setting; a commit, push or merge by an agent; a change to an engineering patch; a secret value in any artifact.

## 12. Entry conditions

| # | Condition | Owner |
|---|---|---|
| EN-1 | W-1 answered and reviewed by me; patches unchanged, or reissued and re-reviewed | Engineer, QA Lead |
| EN-2 | P-1, P-2, P-3, L-1 ruled | Director |
| EN-3 | `git apply --check` passes on both verified mains; `origin/main` unchanged; patches applied and committed on `customer-feedback-01` | Director |
| EN-4 | Engineering records installed on the branches before the SHAs are taken | Engineer, Director |
| EN-5 | `qa/customer-feedback-01` created and pushed in both repositories; both full SHAs sent to me; I bind the pair and order a content manifest | Director, QA Lead |
| EN-6 | Track 1 released, with the effects in section 11 | Director |
| EN-7 | Track 2: released under option A with its own effects sheet, or formally carried to Gate D under option C | Director |
| EN-8 | The alpha revision named | Director |
| EN-9 | Walkthrough DS-1 done and its sheet returned, or waived in writing | Director |
| EN-10 | For DS-2: key, inboxes, tracking off, send allowance | Director |
| EN-11 | No local listener or other build pointed at the shared sandbox while QA runs | Director |
| EN-12 | Deployment still on hold; DEV still frozen | Director |

## 13. Acceptance-to-test mapping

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

## 14. Evidence required for certification

1. The bound SHAs and a content manifest for each tree.
2. QA's own suite, typecheck, lint, build and scan results.
3. The path-by-path diff and the three function-body diffs.
4. The migration record for all three: ledger, rollback proof, stored-row checksums.
5. The tenancy and field matrices for every viewer.
6. The four build-against-database results.
7. Every Part D row with addresses and links masked. For DS-2, your observation, recorded as Director-observed.
8. The W-1 inventory with each legitimate writer shown passing the guard.
9. Browser evidence on three engines, the timezone matrix, and the screen reader notes.
10. Regression results.
11. Findings, each dispositioned. An effects record with every identity and ceiling.
12. The walkthrough sheet, or the waiver.
13. **Track 2: the provider-backed results, or the written list of every Track 2 row carried unproven to Gate D.**

**What a certificate from this Q2 will not say:** that the release is deployed; that the three migrations are on DEV; that an invitation was delivered from alpha; and, under option C, that a pharmacy can be bought.

## 15. Next step

**You rule on section 6.** Then paste `ENGINEER_PROMPT_W1_PROFILE_WRITERS_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md` to the Engineer. It is a read-only question and asks for an answer in chat, not a new return. When the answer is back and I have read it, I will give you the commit commands one at a time.

---

## Glossary

- **Activation function** — the database step that turns a paid add into a live pharmacy.
- **Canary** — a fake secret planted in a test to prove a scan would catch a real one.
- **Captured sender** — a stand-in for the mail service that records what would be sent. Proves content, not delivery.
- **Database-level** — driven through the database's own functions with made-up provider IDs. Not a customer journey.
- **Event ledger** — the table where each environment records every payment event it receives.
- **F02** — the open finding that one payment sandbox is shared by every environment.
- **Fail closed** — when something required is missing, stop safely before any charge.
- **Guard** — here, the database trigger that checks every customer update of a profile row.
- **Isolated stack** — a database, sign-in service and both apps running on one machine, sharing nothing.
- **Listener** — a tool that forwards payment events from the sandbox to a local build.
- **Marker** — a label on a payment object saying which database it belongs to.
- **Migrations 0072, 0073, 0074** — the audit read; added-pharmacy details; own name and profile guard.
- **Sandbox** — the payment provider's test mode. No real money moves.
- **Track** — one of the three groups of Q2 work in section 7.
