# Q4 production reproof — Track 1

**Production reproof returned for adjudication.**

**Decision requested through the Director:** QA Lead adjudication of Track 1 on the Rework 01 candidate.

Section 4 covers 23 rows. 3 ADJUDICATE, 16 PASS, 4 RECORDED. The separate consolidated matrix preserves the latest evidence for all 55 Track 1 IDs and identifies the bound candidate and mode for each observation.

## Entry and identity

Started 2026-12-04T11:44:53+06:00. Closed 2026-12-04T11:57:46+06:00.

- OwedBook, qa/customer-feedback-01, 2c1ee17bacd5b8adb130997b50bf54288190acae. Q4 content manifest 36cf15b137e4445c619e480f27d56e248d57d78f87a575bfba7347261a00754d.
- Account & Billing, qa/customer-feedback-01, fabfaea11d73a418d010aa19c555dca3fd7677c4. Q4 content manifest bff318f99c2cd666bb065ea3a95123d2c34043a0bce6629129996509e368e3c2.
- Both matchers passed. Reused the verified npm run build outputs via next start. Both prior listeners were absent at entry and the matched production outputs were restarted. Both npm run build receipts were exit 0. One real local Mailpit sign-in succeeded in each app. No development process was started.
- Only the certified-main OwedBook full-SHA comparison export was newly built, from ebb8c6b194b3634dab95f8b4995bab2435bc5dca with its own locked install and npm run build. It ran in production for D-1.
- Both worktrees remain free of tracked changes and Account & Billing has the same 11 untracked QA ZIPs. Real environment files were not read. The walkthrough and Engineer workspaces were untouched.

## Results

| Check | Outcome | Scope and evidence |
|---|---|---|
| C-4 | PASS | On a fresh database-level first-pharmacy fixture, the Store admin saw one Pharmacy added row and no registration checkout line. The Owner saw both. The earlier stale-fixture query returned zero matching pharmacy rows and is retained. |
| C-8 | PASS | Owner and Store admin paging, category filters and three audit-zone observations recorded. |
| D-2 | PASS | 4/4 dedicated cases sent to loopback capture. The Store admin case initially hit 409 on the shared fixture and was retried on a fresh QA pharmacy. Masked message text records pharmacy, role and inviter. |
| D-6 | PASS | Blocked-recipient identity and attempts counts, zero blocked captures, early resend, five-attempt cap and expired invitation evaluated. Timestamp advancement was a local fixture. |
| D-7 | PASS | Loopback sender tested refusal, 503 and timeout. Captured distinct claim keys in memory. Browser controlled responses tested the corresponding two user messages. |
| D-8 | PASS | 6/6 production build-info transport cases plus harmless markup and newline in captured inviter name. |
| D-9 | PASS | Count-only production app console scope: {'confirmationQueryLines': 0, 'secretQueryLines': 0, 'emailShapedLines': 0, 'jwtShapedLines': 0}. Captured text was masked and the controlled sender wrote no raw bodies. Prior dev handoff finding remains recorded in RW01. |
| F-2 | PASS | Never invited and actual fixture membership removal rendered the empty notice. A held scope request and injected 503 suppressed the empty notice while loading and after failure. |
| F-3 | PASS | Correct People route rendered history and current access. A local membership change verified accepted-earlier wording and one address per relevant row. Membership restored. |
| F-4 | PASS | The scheduled removal line appeared once for database-level state. Its temporary schedule was restored. |
| F-8 | PASS | 12/12 production sign-in surface title observations carried Pharmacy Books. Switch without setup landed on recovery and is identified in layout evidence. |
| C-3 | PASS | Database-level states: removed/restored history rendered; seller and buyer history stayed separate. Owner replacement used the application database function and gated the former owner. Paid actions remain Track 2. |
| C-5 | ADJUDICATE | Database-level states, rendering proven. A real payment_pending label was absent in default view and present with system steps. The plan calls for a listed unpaid action. Whether that rule applies before an unpaid attempt reaches a terminal outcome needs adjudication. Existing fixture history was retained. |
| C-6 | RECORDED | 2/2 viewers showed the outcome by default and the paired processing step in expanded view. A controlled SQL cursor placed the outcome at position 50 and the request at 51. The earlier browser paging samples did not reach the target fixture. |
| C-7 | PASS | Provider and scheduler rows are database-level states. Owner and system fixtures were compared with the live invitation-sent and delegated audit cells after a synthetic Store admin accepted. |
| D-1 | PASS | Unchanged fallback comparison, in order create/resend/accept/revoke/refused acceptance/revoked memberships/decline. Candidate (201, 200, 200, 200, 410, 0, 200), certified main (201, 200, 200, 200, 410, 0, 200). Delivery used local Mailpit. APP-001 stays open. |
| F-1 | PASS | 12 Member typed probes in three engines, plus actual menu checks and Store admin own/other detail and invite routes. Removed Member and signed-out typed detail/invite samples are attached. |
| F-5 | ADJUDICATE | 15 held-script production observations across three zones; 0 hydration warnings and 0 cases where populated date text changed. Only the OwedBook audit route exposed populated dates after hydration in this fixture. Other routes yielded no comparable date text. See the receipts for coverage. |
| F-9 | ADJUDICATE | 5 groups of production accessibility and keyboard observations. Real screen reader NOT RUN because no real screen reader was available. Control-level coverage gaps remain explicit. |
| G-4 | PASS | 112 viewport and route observations at 320, 375, 768 and 1440. 0 overflows, 0 helper errors, 4/4 reached the actual Pharmacy form. Protected switch fallback and provider-dependent state scope are noted. The extreme-name People overflow is recorded separately under E-9. |
| E-6 | RECORDED | Same historical audit event observed after a rename, in Owner and Store admin views. Output records whether old and current names were visible. |
| E-7 | RECORDED | Ordinary email change to an owned local alias. Record captures pending auth value, profile address retention, People display and audit visibility without addresses. |
| E-9 | RECORDED | All three synthetic sign-up variants were carried into production People/audit observations and captured invitations. The 5,000-character name caused horizontal overflow in People. All three emails sent. Invitation inviter used a temporary database-level profile fixture copied from the corresponding signup record. |

## Trace cleanup and effects

Removed 5 explicitly authorized a02 and Q4 .next/dev/trace files. Zero confirmation-query occurrences remain in those trace locations. The cleanup receipt gives counts and relative paths only. a01 and other development folders were outside this deletion.

The stack remains running on loopback 3100 and 3101. OwedBook is on hosted fallback. The fresh admin retry pharmacy and accepted test invitation remain synthetic QA fixtures. QA services: qa-q2-track1-auth, qa-q2-track1-auth2, qa-q2-track1-api-old, qa-q2-track1-api, qa-q2-track1-mail, qa-q2-track1-db. The local captured sender is stopped. Synthetic Auth users, invitations, Mailpit messages and audit/transfer fixtures were created on the already isolated QA service. A temporary scheduled-removal state and the membership-history fixture were restored. The captured mail sender redirected the configured endpoint to loopback and held values in memory. Raw logs, credentials, links and data are outside this package. No payment provider, real email, shared database, app source edit or Git mutation.

## Boundaries and helper corrections

The initial port check found the old app listeners absent. Restored the matched production executables. The first dedicated sender fault test had no invitation ID because the QA pharmacy already had a pending admin invite. The retry used a known synthetic Member invitation; both attempts are included. A02 audit fixtures were reused where already present and production observations supersede development samples only where indicated. C-5 adds a valid payment-pending fixture to distinguish the provider state from older synthetic labels. Date measurements include a browser-only script hold to compare before and after hydration. Fault-injection UI checks remain identified as controlled responses. The screen-reader portion remains NOT RUN. Paid journeys, A-7, G-3, Owner registration in E-3, old database B-5, E-8 and W-D1 remain outside this reproof. Build mode and role coverage for earlier evidence are indexed in its original package. Previous findings and a01/a02/RW01 archives are preserved.

Pinned kickoff SHA-256: 0289180b3a1e7711cc229e99c73a5a5ad0e4451afd1d11355aa7801932430421.
