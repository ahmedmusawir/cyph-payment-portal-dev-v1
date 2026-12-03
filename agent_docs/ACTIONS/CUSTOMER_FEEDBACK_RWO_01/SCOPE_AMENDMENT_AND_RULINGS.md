# Scope amendment and Director rulings: customer feedback repair (2 and 3 December 2026)

Recorded by the Engineer as instructed. The Director's words govern; this is a faithful summary for the module records.

## Amendment 1 (first release of the rework)

Approves, for CUSTOMER_FEEDBACK_RWO_01 only, three things the ABM007_FINAL branding contract (`CONTRACTS/NO_BREAK_AND_PATHS.md` sections 3, 4 and 6) did not allow: a forward audit migration with read and display changes; dedicated contextual invitation emails with their deployment configuration; the viewer's timezone for billing and removal instants. That file is not edited; this record stands beside it. Not authorized by it: deployment, DEV apply, commit, push, merge, secret provisioning, shared configuration change, external send.

## Rulings D-1 to D-17 (with the Return 02 release)

| # | Ruling |
|---|---|
| D-1 | Continue in the disposable lane; the Director establishes the repair branches after the corrected package is reviewed; the real main checkouts are not mutated |
| D-2 | Implement and rehearse the forward audit migration; DEV apply separately authorized after independent QA; preserve compatibility with certified and deployed builds; no rewriting stored audit history |
| D-3 | Dedicated invitation mail approved, with explicit transport enablement in addition to the mail key and a non-secret indication of the selected transport; configuration and rollback prepared; no secret provisioning, shared configuration change or external send |
| D-4 | Do not defer added-pharmacy details past deployment: implement address, phone and software capture with signup semantics; preserve server-authoritative pricing, NPI uniqueness, operation idempotency and paid activation; a further forward migration, rehearsed locally; a narrowly scoped, audited support-correction procedure prepared and not executed; no general Settings editor |
| D-5 | "Your name" on Profile, saved only to the signed-in person's own profile through an authorized path; own-row access, cross-user refusal and safe rendering tested; no email or password editing expansion |
| D-6 | Accept the shared sign-in subject for this release; prepare newest-email guidance; invitations have their own subject; never an authentication secret in a subject; record the distinction in the customer recipe |
| D-7 | An explicit, helpful access-denied response for Members with a way back; server authorization preserved; no billing or tenant data exposed; affected role matrix run |
| D-8 | Keep the Finish signing in protection and the existing button name; add a concise explanation and consistent instructions in prepared emails; no GET-based, timed or automatic redemption; do not rename the button |
| D-9 | Keep Store admin replacement by invitation and Member-only invitation visibility for Store admins; explain both in the recipe; no outright Store admin removal |
| D-10 | Allow pharmacy and inviter names in invitations under the alpha mail guard, with verified bounds, HTML escaping and subject safety; test hostile, address-like and misleading names; retain the residual content-abuse risk as a production-readiness item |
| D-11 | Least privilege for Store admins in the audit: requester name may be shown; no requester or Owner email, billing error codes or checkout details; existing tenant and role restrictions preserved; exact returned fields proven per viewer; no email fallback |
| D-12 | The accepting person stays the actor of acceptance; the Owner's delegation is clearly distinguished; never infer the actor from nearby unrelated events; recipe updated |
| D-13 | Keep the statement descriptor deferral, P-05 |
| D-14 | Different date styles between apps are acceptable; the same instant is the same day and time for the same viewer; zone labelled where the cutoff matters; true calendar dates and stored cutoffs preserved; billing notice emails may stay labelled UTC |
| D-15 | One token-bearing action link plus a clearly identified, allowlisted public app address for recovery: an explicit exception to the one-link presentation rule; no second credential, arbitrary URL or customer-controlled destination |
| D-16 | Q2 not released; local disposable migration and sign-in tests authorized for engineering; no SCRATCH migration or sandbox charge now; a feasible QA environment proposal prepared; F02 open until event routing is proven; database simulations never labelled as payment journeys |
| D-17 | Engineering walkthrough required before Q2 on the final committed candidate; sheet and environment requirements prepared, nothing filled in |

## Contract note for D-15

Recorded separately: `CONTRACT_NOTE_D15_INVITATION_EMAIL.md` in this folder.

## Rulings with the Return 03 release (same day)

| # | Ruling |
|---|---|
| RB-1 | Option A. On re-add, persist the valid details supplied by the Owner; when an older build supplies none, preserve existing values; do not overwrite good values with absent inputs; test both populated and previously incomplete pharmacies |
| RB-2 | Fail closed. No payment when required pharmacy details cannot be saved; a clear message that nothing was charged; retry behaviour and bounded NPI holds proven; never claim an absence of charges without supporting evidence |
| R-1 | Removed-pharmacy audit history approved for the account Owner only; historical account boundaries preserved (neither a former nor a new Owner gains another account's events through a transfer); Store admin access not widened; transfer behaviour stated and cross-account refusal tested; headline coverage re-proven |
| R-2 | Exclude checkout_operations rows from Store admin audit reads; preserve the Pharmacy added event; Owner visibility and stored history unchanged |
| R-3 | Carry the documented residual invitation content-abuse risk to production readiness; retain alpha mail guards, bounds, escaping and subject safety; not approval for unrestricted production sending |
| Five choices | (1) added-pharmacy details stay required; (2) continuing without 0073 rejected, fail closed; (3) silently retaining old details on re-add rejected, follow RB-1; (4) a saved display name may not be cleared; (5) "The account owner" is an acceptable unnamed-requester fallback for Store admins, never the Owner's email |
| D-8 wording | Heading "Finish signing in" and button "Sign in" confirmed and unchanged; keep the explanatory sentence; emails describe both accurately; no automatic or GET-based redemption |
| RB-5 | Answer the three profile questions and fix demonstrated vulnerabilities; preserve unrelated authorized profile behaviour; document read-time name resolution and whether renames are audited; do not silently introduce a historical-audit policy |
| RB-6 | Include the exact activation-function diff and compatibility evidence; prepare the read-only routing assessment; no provider calls, charges, endpoint or dashboard changes; real sandbox paid-activation proof still required before release; database-driven activation labelled database-level; if safe routing cannot be established, report the blocker and options and do not deploy as a workaround |
| Alpha revision | Still unverified; not to be invented, and current main is not to be treated as deployed |

## Director rulings of 3 December 2026

| # | Ruling |
|---|---|
| Renames (RB-5c) | Accepted for alpha as a known limitation. A name change is not recorded, and older audit rows show the person's current name. To be decided again before production |
| Add-pharmacy event routing | The defect found in Return 03 (add-pharmacy invoice events are not classified by environment, so a foreign one is retried instead of ignored) is recorded as an open follow-up after this release. It is not fixed in this candidate |
| Payment proof | A separate QA payment sandbox is used. Provider-backed journeys run on SCRATCH with that sandbox. Migration and security checks run on an isolated local stack |
| Catalogue fixture | `scripts/stripe-catalogue.mjs` may create its coupon and promotion code in the QA sandbox only. The application's promotion setting (`APA_PROMOTION_CODES`) stays unset |
| Walkthrough timing (amends D-17) | The Director's walkthrough runs alongside Q2 Track 1, instead of before Q2 |
| W-1 | No legitimate profile writer is blocked by migration 0074. The sign-up trigger comes from the baseline, outside the migration chain |

The QA payment sandbox is identified in QA's own records; this record does not name it.

## Still not authorized

Deployment (on hold), applying any migration to DEV, merging to `main`, secret provisioning, shared configuration changes and external email sends each need their own release. Q2 and Gate D are not released by these records.

