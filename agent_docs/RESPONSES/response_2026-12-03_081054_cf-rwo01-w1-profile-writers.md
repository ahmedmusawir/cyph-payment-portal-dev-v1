<!-- Installed on the customer-feedback-01 branch on 3 December 2026 from the Engineer's Downloads copy `ENGINEER_ANSWER_W1_PROFILE_WRITERS_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md` (SHA-256 7ae322b2f5726fd3640f2b3564b4b54a26c34afbbf0e5d95de7c029c10cb3a60). Content below is unchanged. -->

# W-1: profile writers (read-only answer)

**Date:** 3 December 2026, Asia/Dhaka · **Engineer:** Claudy · **Work order:** CUSTOMER_FEEDBACK_RWO_01 · **Answers:** `ENGINEER_PROMPT_W1_PROFILE_WRITERS_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md`

**No legitimate writer is blocked by `profiles_guard_write`.** Nothing needs correcting in 0074, and the Return 03 patches are unchanged. Everything below was read from the two real checkouts on `main` and the Return 03 work lane; nothing was run or edited.

Three points are not answerable read-only; they are listed after item 6.

## 1. Every writer

The guard itself is `before update` only (`0074:56`, lane), so inserts never reach it. It returns at once unless the session's role is `authenticated` (`0074:45`).

| # | Writer | Where | Columns | Session |
|---|---|---|---|---|
| W1 | Sign-up function `handle_new_user()` | OwedBook `supabase/migrations/0049_signup_member.sql:7`: `insert into public.profiles(id,email,full_name) values(new.id,new.email,new.raw_user_meta_data->>'full_name')` … `on conflict(id) do nothing` | id, email, full_name (insert only) | The sign-in service, when it inserts a user |
| W2 | `profile_set_own_name` (new) | Lane `0074:22`: `update public.profiles p set full_name = v_name where p.id = v_uid`; `0074:24` inserts a missing row | full_name (update); id, email, full_name (insert) | Customer session, through lane `src/app/api/profile/name/route.ts:29` |
| W3 | Seed script | OwedBook `scripts/seed/run.mjs:23`: `insert into public.profiles(id,email,full_name) … on conflict(id) do update set email=excluded.email,full_name=excluded.full_name` | email, full_name | Direct database connection with the claim set at `:21`: `SET LOCAL request.jwt.claims = '{"role":"service_role"}'` |
| W4 | Row-security harness probes | OwedBook `scripts/rls-harness/payloads.mjs:17`: `patch: { full_name: "probe-upd" }`, sent at `harness.mjs:66` | full_name | Customer sessions (each cast member) |
| W5 | Harness restore | OwedBook `scripts/rls-harness/harness.mjs:112`: `svc.from(table).update(patch).eq("id", id)` | full_name | Service identity |
| W6 | Baseline backfill (historical) | `docs/migration_add_profiles.sql` step 3: `INSERT INTO public.profiles (id, email, created_at) SELECT … ON CONFLICT (id) DO NOTHING` | insert only | None (run by hand, before the chain) |
| W7 | Rehearsal script (lane only) | Lane `scripts/customer-feedback/rehearsal.mjs:133, 138, 185, 457` and the attack cases at `:463-477` | all | Local database only |

Not writers:
- **App and server code on `main`:** neither repository has a table call on `profiles`. The only `src` hits are the generated types (`src/types/supabase.ts:525`) and a comment (`src/components/global/identity.ts:2`).
- **Account & Billing:** no profile write anywhere in `src` or `scripts`.
- **Migrations 0001 to 0071:** the only write is W1. The other mentions are reads (`0051:38`, `0063:74`, `0071:25, 29, 157, 158`) and one grant change (`0053:29`).
- **Operator commands:** none writes the table.

## 2. How a profile row is created

- **No trigger on the sign-in service's user table is in migrations 0001 to 0071.** 0049 replaces only the function body. 0001 asserts the function exists (`0001:29-31`) but not the trigger.
- **The trigger comes from the pre-chain baseline.** `scripts/db-bootstrap-baseline.sql:100-103`: `CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();`. The same statement is in `supabase/setup.sql:112-115`.
- **On hosted DEV it was recorded as present.** `agent_docs/ACTIONS/APBM-007A-CYBER-PHARMA/EVIDENCE/apply/dev-0053-0060/dev-postconditions.json:59-62`: `"bodyEquals0049": true, "triggerEnabled": true`. That was at the 0060 apply; I have not read it since.
- **So, plainly:** profile rows on the hosted projects are created by a trigger that is outside the migration chain, in the acknowledged baseline.

| Case | What creates the row | Evidence |
|---|---|---|
| Sign-up | W1, on the user insert | `0049:7` |
| Invited person | The server creates the user, then W1 fires. Name is null | OwedBook `src/server/invitationMail.ts:22`: `admin().auth.admin.createUser({ email, email_confirm: true })` |
| Owner registration | Same, with a name | Account & Billing `src/server/provisioning.ts:162-164`: `user_metadata: { full_name: … }` |
| Person with no row | W2's insert branch | Lane `0074:24` |

## 3. Email changes

- **Nothing copies a changed sign-in email into `profiles.email`.** The only trigger is `AFTER INSERT`; there is no update trigger and no code path.
- **The apps offer no email change.** The only account update on `main` is the password: OwedBook `src/app/profile/ProfileForm.tsx:79`: `supabase.auth.updateUser({ password })`. The lane adds one call for the name (`route.ts:32`). Account & Billing has none.
- **Consequence:** if a sign-in email ever changed, the profile email would stay as it was. The guard does not make this worse.

## 4. Older builds

- **`main` (`ebb8c6b…`, `c7d0314a…`) makes no customer-session write to `public.profiles`.** It reads names only through database functions.
- **No earlier commit does either.** A history search of every local branch for a `profiles` table call in `src` or `scripts` returned nothing in both repositories.
- **The revision on alpha is unknown to me.** If it is any commit in these repositories, the answer is the same.

## 5. Verdict per writer

| # | Let through? | Why |
|---|---|---|
| W1 sign-up | Yes | An insert with `do nothing`; it never updates, so the guard never runs |
| W2 own name | Yes | Email and ID unchanged; the name already meets the same rule (`0074:20` against `0074:50`). The insert branch is not guarded |
| W3 seed | Yes | The claim role is `service_role`, so `0074:45` returns at once |
| W4 harness probes | Yes, same outcomes as before | "probe-upd" is a valid name on the person's own row; other rows are still stopped by the policy first |
| W5 harness restore | Yes | Service identity |
| W6 backfill | Yes | Insert only, no customer session |
| W7 rehearsal | As designed | Only the attack cases are refused |
| Database editor, migrations, direct scripts | Yes | No customer claim |
| Superadmin in a customer session | Yes for email; name must meet the rule | `0074:46-47`. No code on `main` does this |

**Writers blocked: none.**

## 6. Correction

Not triggered. No change to 0074 is proposed.

## Not answerable read-only

1. **Is the sign-up trigger on DEV and SCRATCH today?** A read of the trigger list on each project would settle it. The last record is from the 0060 apply.
2. **Why my local rehearsal had no sign-up trigger.** The bootstrap script creates it, so its absence came from how I built the local sign-in tables; I cannot establish the cause by reading. Return 03's "not checked" for sign-up stands, and item 5 for W1 rests on reading.
3. **Can a signed-in person change their sign-in email by calling the sign-in service directly, outside the apps?** That depends on the hosted project's sign-in settings.

One observation for the record, not a blocker: the name rule is not applied at creation. W1 copies whatever name the sign-up carries, with no length check. Whether that is reachable by a customer depends on whether public sign-up is enabled on the hosted project, which I did not read.

## Patches

Unchanged.

| Item | SHA-256 |
|---|---|
| OwedBook patch | `8d8f60c23879b998f3654d1c8c5f5f4311bea5c1f01279652ab35edf4ac87077` |
| Account & Billing patch | `6d4f681e4929e23d7f2ef1073ae1b3490f070c75d385f2ae00842b354779473b` |
| Return 03 ZIP | `d9dae3d2ea9915e2a8b7f69a4bce8d12eaa74f780337bf670598a09c6f9ed670` |

The ZIP copy in Downloads now sits in `~/Downloads/_ARCHIVE/` with the same fingerprint. Both real checkouts are on `main` at the expected commits with only the 11 retained ZIPs untracked.

This copy was written to Downloads on the Director's instruction after the answer was given in chat; the prompt itself asked for no file.

Deployment remains on hold. Q2 and Gate D are not released.

## Glossary

| Term | Meaning |
|---|---|
| Guard | The 0074 trigger `profiles_guard_write`, which refuses certain updates to a profile row |
| Customer session | A signed-in person's own connection; the database sees the role `authenticated` |
| Service identity | The server's privileged connection; the database sees `service_role` |
| Sign-in service | The hosted component that holds user accounts and passwords |
| Baseline | The database objects that existed before migration 0001 and that the chain only acknowledges |
| Claim | The role label the database reads from the session to decide who is calling |
| Harness | The script that probes each table as each kind of person to confirm the access rules |
