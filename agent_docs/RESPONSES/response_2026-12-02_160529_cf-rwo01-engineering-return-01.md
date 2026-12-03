<!-- Installed on the customer-feedback-01 branch on 3 December 2026 from the Engineer's Downloads copy `ENGINEER_RETURN_CUSTOMER_FEEDBACK_RWO_01_2026-12-02.md` (SHA-256 0b3d39bc7e39984081eedd269e6d0822119f51a6f8bb0253e656316a0a83d92e). Content below is unchanged. -->

# Customer feedback repair: engineering return 01

**Date:** 2 December 2026, 16:10 Asia/Dhaka · **Engineer:** Claudy · **Work order:** CUSTOMER_FEEDBACK_RWO_01

The repairs are built and pass the engineering checks, but they are not in either repository yet. They are two patches, because creating the repair branches is a Git change and Git is the Director's. Both checkouts are still on `main`, unchanged, with the 11 retained ZIPs untouched.

The Director walkthrough has not happened; the sheet in the package is blank. Nothing was deployed, applied to DEV or SCRATCH, sent, or provisioned.

## What is in the patches

| Item | Outcome |
|---|---|
| Duplicate email in the member row | Fixed |
| Scheduled removal in OwedBook Billing | Fixed, using the date the existing reads already return |
| Invitation history versus current access | Fixed |
| No-permitted-stores explanation | Fixed; names no pharmacy, person or reason |
| Stale errors on Owner step, Pharmacy step, add-pharmacy details | Fixed; server verdicts and payment or billing failures are not erased by typing |
| Store selector name, radios, consent boxes | Selector and the add-pharmacy consent group were already correct on main; one gap fixed (add-pharmacy field messages were not tied to their fields) |
| Browser title | Already carries the brand on main; six sign-in pages per app that lacked it now have it |
| Email and Stripe configuration | Prepared with "Account & Billing" wording; not applied |
| Audit (approved amendment) | Migration 0072 and the display changes are implemented and rehearsed on a local throwaway database |
| Invitation email (approved amendment) | Implemented; switched off until OwedBook has its own mail key, and until then invitations behave exactly as today |
| Timezone (approved amendment) | Viewer's timezone in both apps; cutoffs name the zone |

Not built, returned for decision: details for added pharmacies, a saved name for invitees, the silent Member redirect, the "Finish signing in" wording, a distinct sign-in subject, and the two observations Coach flagged.

## Checks run

| Check | Result |
|---|---|
| OwedBook: typecheck, lint, unit tests, production build | Clean; 462 of 462 tests (409 on main) |
| Account & Billing: same | Clean; 606 of 606 tests (588 on main) |
| Migration 0072 rehearsal, local database | 27 of 27 checks: history byte-identical, tenancy and paging unchanged, requester read from the operation's own row |
| Both patches against the verified mains | Apply cleanly (checked, not applied) |

Not run: any browser session, Playwright, the row-security harness, the bundle scan script, any real email, anything on DEV or SCRATCH.

## Provider behaviour, as verified

- The official documentation says link generation is for sending through your own mail provider, and that magic links are single use and expire after an hour by default.
- It does not say whether a newer link cancels an older one. On the provider's own image, run locally, it does: the first link was refused once a second existed.
- Consequence: an invitee who switches apps or asks for a sign-in link after being invited will find the invitation link dead. The invitation itself survives and is waiting after any sign-in; the email says so.
- The DEV project's own token lifetime and click-tracking setting were not read.

## Decisions needed

| # | Decision | Recommendation |
|---|---|---|
| 1 | Who puts the repairs on branches | You run the commands in `10_GIT_INSTRUCTIONS.md`, or create the branches and tell me to apply the patches |
| 2 | When migration 0072 goes to DEV | After QA rehearses it on its own isolated database, under a release sheet like 0070 and 0071 |
| 3 | Turn on the dedicated invitation email | Yes: a send-only mail key for OwedBook and the existing sender address |
| 4 | Address, phone and software for added pharmacies | Build as its own piece; it needs a second migration and paid-flow regression. Correct existing pharmacies through support |
| 5 | A saved name for invitees | One "Your name" field on the Profile page |
| 6 | Sign-in emails sharing one subject | Accept for now; apply the prepared "use the newest email" line |
| 7 | Members silently redirected | Show the same "You don't have access" page the Store admin gets |
| 8 | "Finish signing in" step | Keep it; say why in one sentence and rename the button |
| 9 | Two observations (no remove control for the Store admin; admin's own invitation hidden) | Keep both as intended and explain them in the recipe |

## Walkthrough

`05_DIRECTOR_ENGINEERING_WALKTHROUGH.md` has 13 checks, one at a time. The audit checks need a database with 0072; the invitation check needs the mail key and a send authorization, with a fallback check if neither exists.

## Still running on this machine

Two local containers from the rehearsal, bound to localhost only and holding synthetic data: `cf-rwo01-rehearsal` and `cf-rwo01-auth`. Remove with `docker rm -f cf-rwo01-rehearsal cf-rwo01-auth`.

## Repository records

No session file, response log, changelog entry or `RECOVERY.md` update was written, because that would edit `main`. Drafts are in the package under `records_for_branch/` and go in once the branches exist.

## Files

- Package: `/home/moose/Downloads/CUSTOMER_FEEDBACK_RWO_01_ENGINEERING_RETURN_01.zip` (SHA-256 `454c73163041eea4ac9b17ebd2ac3f9e9f0b8c35bb01a68f9e02becb6d4b0103`). Start with `01_START_HERE.md`.
- Work lane: `/home/moose/NEXTJS/CYBER_PHARMA/ARCHIVE/CUSTOMER_FEEDBACK_RWO_01_WORK/`

Engineering return ready for Director walkthrough and independent QA. Deployment remains ON HOLD. Gate D remains OPEN.
