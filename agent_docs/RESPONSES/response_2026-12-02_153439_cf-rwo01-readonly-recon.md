<!-- Installed on the customer-feedback-01 branch on 3 December 2026 from the Engineer's Downloads copy `ENGINEER_RECON_REPORT_COACH_ITEMS_2026-12-02.md` (SHA-256 b6f95b70d1bd24782fc4567ef20558fe24834d608a76feb0c963a1fa4ee287d1). Content below is unchanged. -->

# Read-only recon report: customer walkthrough items (2 Dec 2026)

**From:** the Engineer · **For:** the QA Lead and the Director · **Date:** 2 December 2026

All ten questions are answered from source. Nothing was built, run, installed or changed. Three points remain unverified because they need a database, a dashboard or the mail provider's documentation; they are marked and listed in "Unresolved questions" near the end.

Two notes on process:
- This repository's `CLAUDE.md` asks for a session file and a response log for every report. The assignment forbade any new file, so neither was written in the repository. This copy in Downloads was written afterwards at the Operator's request.
- No external call was made, so no provider documentation was read. Where a provider capability matters, the answer rests on repository evidence only.

## Baseline

| Repository | Branch | Commit | Matches expected | Working tree |
|---|---|---|---|---|
| Account & Billing (`cyph-payment-portal-dev-v1`), "A&B" below | `main` | `c7d0314a4e2318477a65310a02189b8ced2e2513` | Yes | Only the 11 expected untracked QA ZIPs under `agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/`; no tracked file changed |
| OwedBook (`cyph-v1-dev`), "OB" below | `main` | `ebb8c6b194b3634dab95f8b4995bab2435bc5dca` | Yes | Clean |

Things to know before reading the answers:
- All database migrations live in OwedBook (`OB: supabase/migrations/0001` to `0071`). Account & Billing has none.
- "Protected" below means section 4 of `A&B: agent_docs/ACTIONS/ABM007_FINAL/CONTRACTS/NO_BREAK_AND_PATHS.md`: `src/server/**`, `src/app/api/**`, `supabase/migrations/**` ("No new migration"), deploy files and secrets, among others.
- That contract belongs to the ABM007_FINAL module. Whether it binds the new repair work order is for the Director to say.

## 1. Audit actor, stored level

**Who writes, and as whom.** All three actions are authorized as the signed-in Owner but written by the service role, so the database sees no user.

- The route authorizes with the Owner's cookie session. `A&B: src/server/storeOperations.ts:71-73`: `const { data } = await userClient.auth.getUser();` then `ownerOverview(userClient)`.
- Every write then goes through the service-role client. `A&B: src/server/db.ts:15`: `const r = await admin().rpc(fn, args);`

| Action | Entry | SQL that writes |
|---|---|---|
| Add pharmacy | `storeOperations.ts:163` `rpc('store_operation_claim', { … p_actor: ctx.userId … })`, later `:435` `rpc('store_add_activate', …)` | `OB: 0069:310-313` inserts the operation; `0070:76` onward (`store_add_activate`) creates the pharmacy |
| Schedule removal | `storeOperations.ts:444` `rpc('store_lifecycle_request', { p_kind: kind, … p_actor: ctx.userId …})`, then `:469` `store_lifecycle_commit` | `OB: 0063:179-181` inserts the operation; `0063:207` sets `removal_effective_at` |
| Undo removal | Same two calls with `store_removal_undo` | `OB: 0063:212` clears the removal dates |

- The audit trigger records the database session's user. `OB: 0030:71`: `(auth.uid(), v_role, v_business_id, tg_table_name, …)`. Under the service role `auth.uid()` is null and the role is `service_role`.
- The audit read turns that into "system". `OB: 0071:143`: `when s.actor_role = 'service_role' then 'system'`.

**Is the Owner's user ID stored anywhere? Yes, in three places.**
- `store_operations.actor_user_id`: `OB: 0062:47` `actor_user_id uuid not null,`, filled from `p_actor`.
- `store_quotes.actor_user_id`: `OB: 0062:9` (add-pharmacy only).
- `audit_logs.new_data` of every `store_operations` audit row, because the trigger stores the whole row: `OB: 0030:49` `j := to_jsonb(new); … v_new := j;`.

It is not in the audit row's `context` (null for these rows, `0030:55-57`) and not on the `businesses` rows.

**Can the audit page's current read reach it? No.**
- `admin_audit` returns a whitelisted `detail`, never `new_data`. `OB: 0071:125-126`: `when 'store_operations' then … 'kind', … 'store', … 'state_from', … 'state_to'`.
- The only other owner read of operations omits it too: `OB: 0067:10-12` (`owner_store_operations`).
- The browser cannot read the tables directly: `OB: 0062:71` `revoke all on public.store_operations from public, anon, authenticated;`.

**Smallest change that would surface it.** One forward migration that replaces two functions, plus a display change. No new table or column, and old rows are covered because the ID is already in `new_data`.
- `audit_detail`: add the requester for `store_operations` (from `actor_user_id`).
- `admin_audit`: join `profiles` for that ID, as it already does for `user_id` at `0071:145,158`.
- `OB: src/components/admin-portal/auditDescribe.ts`: show it, for example "Owner name (requested)".

**What that does not cover.** The `businesses` rows ("Pharmacy added", "Store removal scheduled", "Store removal cancelled") carry no link to the operation. To attribute those, either:
- hide them in favour of the operation rows (see question 5), or
- have the write functions pass the requester to the trigger, which means replacing `audit_write`, `store_lifecycle_commit` and `store_add_activate`.

Both need a migration; the first is far smaller.

**Side finding.** For add-pharmacy, operation rows written before activation are not on the audit page at all.
- Their `business_id` is null (`0030:55-57`).
- The owner scope admits null-pharmacy rows only for `accounts` and `subscriptions` (`0071:153-155`).

**Repair scope**

| Item | Value |
|---|---|
| Files | New `OB: supabase/migrations/0072_*.sql`; `OB: src/components/admin-portal/auditDescribe.ts`; `OB: src/__tests__/manual-qa/audit-describe.test.ts`; possibly `OB: src/services/auditLog.ts` (row type) |
| Protected | Yes: `supabase/migrations/**`. The component and test are on the allowed list |
| Migration | Yes |

## 2. Audit actor, display level

**`actorLabel` and the "System" rule.** `OB: src/components/admin-portal/auditDescribe.ts:112-121`:

```ts
const SYSTEM_ACTOR: Record<string, string> = {
  … store_operations: "System (billing or scheduler)", businesses: "System (billing or scheduler)",
};
export function actorLabel(r: RawAuditRow): string {
  if (r.actor && (r.actor.name || r.actor.email)) return String(r.actor.name || r.actor.email);
  if (r.actor_kind === "system") return SYSTEM_ACTOR[r.table_name] ?? "System (automatic)";
  return "Not recorded";
}
```

So any `store_operations` or `businesses` row written by the service role reads "System (billing or scheduler)".

**The "Store admin role delegated" row.**
- It is the UPDATE of the Owner's own `user_businesses` row from admin to member. `OB: 0064:177`: `update public.user_businesses ub set role = 'member' where … ub.user_id = v_admin;`.
- That statement runs inside `invitation_accept`, called by the invited person: `OB: 0064:150` `v_uid uuid := auth.uid()`.
- So the stored actor is the person who accepted, which is the new Store admin. That is truthful as a record of who triggered the change; it is not the Owner who chose to delegate.
- The detail sentence comes from a different field, the row's `user_id` compared with the viewer: `auditDescribe.ts:64-66` `isOwner … d.user_id === r.ownerUserId` gives "(account owner) delegated the Store admin role".

**Can the page read the inviter behind that role change? No.**
- The detail for `user_businesses` is only `user_id`, `role_from`, `role_to` and that person's name (`OB: 0071:117,145`).
- The inviter is stored: `OB: 0064:11` `inviter_user_id uuid not null,`. The invitation whitelist leaves it out (`0071:114-116`).
- The separate "Invitation sent" row does show the inviter as actor, because `invitation_create` runs as the user (`0071:71` inserts `auth.uid()`). Nothing ties that row to the role-change row.
- Linking them needs the same kind of migration as question 1.

## 3. Dates

**`formatDate` (Account & Billing).** `A&B: src/services/portal/format.ts:17-22`:

```ts
export function formatDate(value: string | undefined): string {
  if (!value) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!m) return value;
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}
```

- Time zone: none applied. It prints the first ten characters of the string as the server sent it.
- For a database timestamp that is the database's own offset. That is expected to be UTC but is not answerable read-only; it needs one raw overview response. The walkthrough is consistent with UTC: 1 Jan 8:53 PM Central is 2 Jan 02:53 UTC, shown as "2 Jan 2027".
- Its own comment says it was written for calendar dates, not instants (`format.ts:16`).

Callers of `formatDate`:

| File and line | What it prints |
|---|---|
| `A&B: src/components/portal/account/StoreRemovalControl.tsx:21` | Period end in the removal dialog and the "Removal scheduled for" message |
| `StoreRemovalControl.tsx:40` | "Leaves on …" |
| `A&B: src/components/portal/account/DashboardView.tsx:30` (local `date` helper) | Used at `:235` grace deadline, `:249` subscription end, `:312` "1 pharmacy leaves on", `:319` Next payment / Paid through |
| `A&B: src/components/portal/account/OwedBookReferenceView.tsx:52,72` | Mock reference view; no route under `src/app` imports it |
| Re-exports only | `src/services/portal/index.ts:21`, `src/services/portal/ffm.ts:9` |

**`formatChargeDate` (OwedBook).** `OB: src/components/admin-portal/format.ts:10-13`:

```ts
export const formatChargeDate = (iso: string): string => {
  const d = new Date(iso);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
};
```

- Time zone: UTC, explicitly.
- Callers: `OB: src/components/admin-portal/BillingRow.tsx:29` (Paid through), `:30` (Next payment), `:41` (demo Next charge), `:43` (demo Retry).

**Every other place a billing or removal date is printed**

| Place | Code | Time zone |
|---|---|---|
| `A&B: src/components/portal/account/AddStoreFlow.tsx:30`, used at `:187` (Covers until), `:189` (Price valid until), `:223` (Complete payment by) | `new Date(iso).toLocaleString()` | Viewer's browser zone, date and time. This is the "1/1/2027 8:53 PM" on the quote |
| `A&B: src/server/billingNotices.ts:18`, used at `:28`, `:35` (notice emails) | `new Date(iso).toUTCString().replace(/:\d\d GMT$/, ' UTC')` | UTC, labelled |
| `OB: src/components/admin-portal/auditDescribe.ts:28-31`, used at `:78` ("leaves on") | `t.toLocaleDateString(undefined, { dateStyle: "medium" })` | Viewer's browser zone. This is the "Jan 1, 2027" in the audit log |
| `OB: auditDescribe.ts:124-129` (audit "When" column) | `Intl.DateTimeFormat(undefined, { … timeZoneName: "short" …})` | Viewer's browser zone, labelled |
| `OB: src/components/invitations/InvitationsScreen.tsx:58` (invitation expiry; not billing) | `new Date(i.expires_at).toLocaleString()` | Viewer's browser zone |
| `OB: src/components/admin-portal/format.ts:16`, used by `AuditScreen.tsx:58` | Raw ISO slice | UTC as stored. Whether `AuditScreen` is reachable in real mode was not confirmed |

**Cause of APP-003.** The same instant is printed as a UTC date on Account & Billing's billing page and in OwedBook Billing, and as a viewer-local date in the audit log and on the quote.

**Repair scope**

| Item | Value |
|---|---|
| Files | `A&B: src/services/portal/format.ts`, `StoreRemovalControl.tsx`, `DashboardView.tsx`, `AddStoreFlow.tsx`; `OB: src/components/admin-portal/format.ts`, `BillingRow.tsx`, `auditDescribe.ts`; tests coupled to these; `A&B: src/server/billingNotices.ts` only if notice emails are to match |
| Protected | Components: no. `A&B: src/services/portal/format.ts` is neither protected nor on the allowed list. `billingNotices.ts` is protected except for brand strings |
| Migration | No |

## 4. Scheduled removal in OwedBook Billing

**Yes. Both reads the billing screen already makes return the date; the client drops it.**

- Service: `billingService.listBilling()` in `OB: src/services/adminDemo.ts:414-423`, called from `BillingScreen.tsx:32-33`.
- Read 1: RPC `admin_stores`, via `stores.listMyStores()` (`adminDemo.ts:375,420`). `OB: 0063:53-54` returns `'id', 'account_id', 'name', 'ncpdp', 'npi', 'status', 'removal_effective_at', 'member_count'`, plus `subscription_status` for the owner.
- Read 2: RPC `owner_billing_overview` (`adminDemo.ts:421`). `OB: 0063:131-132` returns `'stores'` with `'id', 'name', 'npi', 'status', 'removal_effective_at'`, alongside `account_id`, `access`, `subscription` and `billable_count`.

Where it is dropped:
- `adminDemo.ts:361`: the `StoreRecord` type has no `removal_effective_at`, and `mapStore` (`:366`) does not copy it.
- `adminDemo.ts:421`: the overview is typed as `{ account_id; subscription }` only.
- `OB: src/types/adminDemo.ts:76-87`: `BillingLine` has no removal field.
- `BillingRow.tsx:23-31`: prints only plan, pharmacy count and one date. The "ACTIVE" pill is the subscription's status, not the pharmacy's.

**Repair scope**

| Item | Value |
|---|---|
| Files | `OB: src/services/adminDemo.ts`, `OB: src/types/adminDemo.ts`, `OB: src/components/admin-portal/BillingRow.tsx`, `OB: src/__tests__/admin-portal/BillingDetails.test.tsx` |
| Protected | None. `src/services/` and `src/types/` are not on the allowed list either |
| Migration | No |

## 5. Duplicate audit rows

**"Store removal scheduled" comes from two different stored rows of one action.**

| Stored row | Written at | Wording rule |
|---|---|---|
| `businesses` UPDATE where `removal_effective_at` goes from null to a date | `OB: 0063:207` | `auditDescribe.ts:77-78`: `{ what: "Store removal scheduled", details: … leaves on ${day(d.removal_to)} …` |
| `store_operations` UPDATE to `completed`, kind `store_removal` | `OB: 0063:215` | `auditDescribe.ts:99`: `if (d.state_to === "completed" && d.kind === "store_removal") return { what: "Store removal scheduled", … leaves at the end of the billing period …` |

Both are category "stores", so both show by default. The same action also writes a `store_operations` INSERT ("Store removal started", default view) and lease updates ("processing step", hidden).

**"Record changed: checkout" is any `checkout_operations` insert, update or delete row.**
- There is no case for that table, so it falls to the default branch. `auditDescribe.ts:104-107`: `` return { what: `Record ${verb}: ${word}`, details: "", category: "other" }; `` with `checkout_operations: "checkout"` at `:17`.
- These rows enter the owner's scope once `business_id` is set at provisioning (`OB: 0069` `provision_paid_registration`, the final `update public.checkout_operations … business_id = v_business`).
- After that, every later pass by the webhook or the status poll writes two more:
  - lease taken: `OB: 0057:112-114` `set lease_owner = p_owner, … attempts = o.attempts + 1`
  - lease released: `A&B: src/server/provisioning.ts:107`
- That gives 1 + 2 per pass, which fits the five seen. The exact five rows are not answerable read-only; it needs the `audit_logs` rows for that account.

**The rule for default view versus "Include views and system steps".**
- Client: `OB: src/components/admin-portal/LiveAuditLog.tsx:68`: `.filter((r) => (showAll || (r.category !== "views" && r.category !== "system")) && …`. The category is set per row by `describeAudit`.
- Server: view events are left out unless asked for. `OB: 0071:151`: `and (p_include_reads or a.action <> 'read_page')`.
- "Record changed: checkout" is category "other", not "system", so it shows in the default view.

**Repair scope**

| Item | Value |
|---|---|
| Files | `OB: src/components/admin-portal/auditDescribe.ts` and `OB: src/__tests__/manual-qa/audit-describe.test.ts`, for a presentation-only fix (class checkout rows as system steps; show one of the two "scheduled" rows) |
| Protected | No |
| Migration | No. Only if rows are to be filtered in the database instead |

Which of the two "scheduled" rows survives should be decided together with question 1: the `businesses` row has the date but no requester; the operation row can carry the requester but not the date.

## 6. Store admin's own invitation

**Yes, filtered on purpose, in SQL.**

- `OB: 0064:116`: `-- I5: list for managers. Store admins see member invitations only.`
- `OB: 0064:126`: `from public.store_invitations i where i.business_id = p_business and (v_role = 'owner' or i.role = 'member'));`
- The Store admin's own invitation has `role = 'admin'`, so it is excluded.
- The same split governs who may resend or revoke: `0064:92` (`invitation_manager_ok`).
- The route passes the list through unchanged: `OB: src/app/api/stores/[id]/invitations/route.ts:11`.
- No later migration replaces `store_invitations_list`.

## 7. Invitation email

**`dispatchInvitation` end to end** (`OB: src/server/invitationMail.ts:31-51`), called after the user-authorized SQL check (`OB: src/server/staff.ts:65-69`):

1. Read the invitation's address with the service role and require it pending. `:16`: `.from('store_invitations').select('email,status')`.
2. Mail guard before anything is spent. `:34-35`: `const guard = guardDecision(email); if (!guard.allowed) { … return { status: 'blocked' …`.
3. Claim a dispatch attempt. `:36`: `admin().rpc('invitation_dispatch_claim', …)`. Limits are 5 attempts, 60 seconds apart (`OB: 0064:232-233`).
4. Make sure the identity exists. `:22`: `admin().auth.admin.createUser({ email, email_confirm: true })`. An existing one is reused.
5. Send the hosted sign-in email with the anonymous key. `:48`: `` anon.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: `${ownOrigin()}/api/auth/confirm` } }) ``.
6. After sign-in, a person with pending invitations is sent to `/invitations` by `OB: src/server/emailLink.ts` in `confirmSubmit` (`my_invitations`).

The call passes only the address and the redirect, so the hosted template has nothing about pharmacy, role or inviter. That is the cause of APP-001.

**Can a one-time token for the existing confirm page be minted without sending mail? The repositories indicate yes.**
- Call: `auth.admin.generateLink({ type: 'magiclink', email })`, with the service-role client.
- Evidence it yields a usable token: `OB: src/server/handoff.ts:181-184` (identical in `A&B: src/server/handoff.ts:181-184`): `const link = await service.auth.admin.generateLink({ type: 'magiclink', email: user.data.user.email });` then `memory.auth.verifyOtp({ token_hash: link.data.properties.hashed_token, type: 'magiclink' })`.
- The confirm page already accepts that type. `emailLink.ts:15`: `const TYPES = ['email', 'magiclink'] as const;`. A link of the form `<own origin>/api/auth/confirm?token_hash=<hashed_token>&type=magiclink` passes `confirmEntry` (`:34`).
- That the call sends no email is inferred from its use on every app switch. It is not confirmed from provider documentation: unverified.

Risks:
- The link would be a full sign-in credential carried in mail we send ourselves. It must never be logged, and click tracking must be off at the sender (rule 6 in `EMAIL_AND_STRIPE.md:19`).
- Token lifetime and single use follow the provider's setting (3600 s per `STAGING_MAIL_AND_AUTH.md:42`). Whether minting a new link cancels an earlier one for the same person is unverified.
- The provider's own per-address email rate limit no longer applies; only the 5-attempt, 60-second dispatch limits remain.
- It widens the service key's use in OwedBook, which `OB: src/server/db.ts:1-5` describes as narrow and pinned by a boundary test.
- It reverses two recorded positions, so it needs a ruling:
  - `A&B: src/server/billingNotices.ts:2`: "sign-in/invitation mail keeps the Auth SMTP path".
  - `EMAIL_AND_STRIPE.md:10`: "Purpose-specific copy would need different sending code, which is out of scope".
- Preserved: opening the link still signs nobody in, because only the button's POST redeems the token.

**What OwedBook would need to send an email itself.**
- A mail API secret. OwedBook has exactly one secret today: `OB: upload-secrets.sh:22` `"SUPABASE_SECRET_KEY=cyph-owedbook-alpha-supabase-secret-key"` and `OB: stark-deploy.yaml:43`.
- A sender setting.
- The Account & Billing equivalents:
  - Key: `process.env.RESEND_API_KEY`, `billingNotices.ts:45,71`; declared at `A&B: stark-deploy.yaml:60` and `A&B: upload-secrets.sh:26`.
  - Sender: `process.env.BILLING_EMAIL_FROM || BILLING_EMAIL_FROM_DEFAULT`, `billingNotices.ts:73`; default at `:12` `'Pharmacy Books <no-reply@cyberizedev.com>'`.
  - Send call: `billingNotices.ts:42-50`, a POST to `https://api.resend.com/emails` with an idempotency key.
- Whether the sending domain is verified for this use is not answerable read-only.

**Data available at send time.**

| Datum | Where | Status |
|---|---|---|
| Role | `store_invitations.role` (`OB: 0064:10`) | Stored; one more column on the existing read |
| Pharmacy name | `businesses.pharmacy_name` via `store_invitations.business_id` (`0064:7`) | Stored; one more read |
| Inviter ID | `store_invitations.inviter_user_id` (`0064:11`) | Stored |
| Inviter name | `profiles.full_name` (read this way at `0071:23`) | May be empty; unverified for Owners |
| Inviter email | `profiles.email` | Stored |

Today `dispatchInvitation` reads only `email,status`.

**Repair scope**

| Item | Value |
|---|---|
| Files | `OB: src/server/invitationMail.ts`; possibly a new sender module beside it; `OB: stark-deploy.yaml`, `OB: upload-secrets.sh`, `OB: cloudbuild.yaml` for the new secret; `OB: src/__tests__/manual-qa/invitation-mail-policy.test.ts` and the boundary tests |
| Protected | Yes: `src/server/**`, deploy files and secrets |
| Migration | No. All the data is already stored |

## 8. People list

- The live list titled "People with access" in real mode is rendered by `OB: src/components/admin-portal/LiveStaffPanel.tsx:144-155`, mounted for real mode at `InviteScreen.tsx:80`.
- It prints each person once. `LiveStaffPanel.tsx:28`: `const who = (m) => m.name || m.email;` and `:149`: `{who(m)} · … {memberRoleLabel(m)}`. No duplicate there.
- The duplicate is in the other live list: the "Members · N" roster on the pharmacy's detail page (`StoreDetailScreen.tsx:105,113`, via `MemberRoster`, then `MemberRow`).
- `OB: src/components/admin-portal/MemberRow.tsx:29`: `const display = member.name || member.email;`. Then `:56` prints `{display}` and `:58` prints `{member.email}`. With no saved name the email appears twice.
- The name is empty for invitees because the real read maps `name: m.name || ""` (`adminDemo.ts:389`).

## 9. Form errors

"Yes" means an error stays on screen after the person corrects the input and clears only on the next submit.

| Form | File | Same pattern? | Evidence |
|---|---|---|---|
| Registration, Owner step | `A&B: …/register/OwnerView.tsx` | Yes | `setErrors(found)` only in `submit` (`:59`); field setter (`:53`) and checkbox `onChange` (`:111`) never touch errors |
| Registration, Pharmacy step | `A&B: …/register/PharmacyStepView.tsx` | Yes | `setErrors` only in `submit` (`:85`, `:107`, `:110`); fields call `onChange={setForm}` (`:149`) |
| Review, three consents | `A&B: …/register/ReviewView.tsx` | No | `:179`: `const missing = (k) => consentErr > 0 && !consents[k];` so each box's error goes when ticked |
| Review, APA code field | same | No | `:342-345`: `setCode(e.target.value); setCodeMsg(null);` |
| Review, checkout problem banner | same | Yes (banner, not a field) | `setProblem(null)` only at `submit` (`:150`) |
| Add pharmacy (name, NPI, NCPDP) | `A&B: …/account/AddStoreFlow.tsx` | Yes | `setError(null)` only in `getQuote` (`:120`) and "Change details" (`:203`); the field `onChange` handlers (`:175-177`) do not clear |
| Add pharmacy, quote consents | same | No error shown | The Pay button is disabled until all three are ticked (`:200`) |
| Sign in with password | `A&B: src/app/login/LoginPageContent.tsx` | Yes (form-level) | `setError(null)` only on submit (`:43`) |
| Email me a sign-in link | `A&B: src/components/auth/LinkRequestForm.tsx` | Yes (status banner) | State changes only in `onSubmit` (`:21-23`) |
| Activation page (resend, edit) | `A&B: …/activation/ActivationView.tsx` | No form fields | Messages are reset at the start of each action (`:118`, `:137`) |
| Finish signing in; switch account | `A&B: src/components/auth/AuthPages.tsx:26,66` | No | Plain posts with no client validation |
| `AddStoreView`, `ConfirmStoreView` | `A&B: …/account/` | Not reviewed | Not imported by any route under `src/app` |
| OwedBook sign in | `OB: src/components/auth/LoginForm.tsx` | Field errors: no (unverified). Server error banner: yes | `useForm({ resolver: zodResolver(formSchema), … })` (`:46-52`) with no mode set; the library's default re-validation is not confirmed from its documentation. `setError(null)` only on submit (`:66`) |
| OwedBook email me a sign-in link | `OB: src/components/auth/LinkRequestForm.tsx` | Yes (status banner) | Same shape as Account & Billing (`:21-23`) |
| OwedBook change password | `OB: src/app/profile/ProfileForm.tsx` | Yes | `setValidationError(null)` only inside `handlePasswordUpdate` (`:68`); inputs' `onChange` (`:174`, `:186`) do not clear |
| OwedBook invite someone (real) | `OB: …/LiveStaffPanel.tsx` | Yes (status message) | `setMessage(null)` only in `run` (`:63`) |
| OwedBook invite member (demo only) | `OB: …/InviteMemberForm.tsx` | Not reachable in real mode | `:73`: `if (!isDemoMode()) return …` |
| OwedBook settings | `OB: …/SettingsForm.tsx` | Same library form as sign in (unverified) | The contract says settings stay read-only; whether this form renders in real mode was not confirmed |
| OwedBook add store dialog (demo) | `OB: …/AddStoreButton.tsx` | No validation errors shown | Real mode uses a link to Account & Billing (`:25-41`) |

## 10. Email subject

**Unverified. Neither repository shows that the hosted sign-in email's subject can differ per message, and no provider documentation was inspected.**

What the repositories do show:
- The subject is a single fixed string per template, set in the dashboard. `A&B: agent_docs/ACTIONS/ABM007_FINAL/EVIDENCE/E2/email/README.md:30`: `` | Subject | `Your Cyber Pharma sign-in link` | `Your Pharmacy Books sign-in link` | ``.
- One template serves four uses. `EMAIL_AND_STRIPE.md:7`: "One Supabase-hosted "Magic Link" template … serves ordinary sign-in in both apps, the access email after a purchase, and OwedBook store invitations."
- The body uses template variables and conditionals. `DEV_MAGIC_LINK_TEMPLATE_AMENDED.html:5-6`: `{{ if eq .RedirectTo "http://localhost:3000/api/auth/confirm" }}` and `{{ .TokenHash }}`. Nothing shows the subject field evaluating them.
- No send call passes a subject or per-message data. Each passes only the address, `shouldCreateUser` and `emailRedirectTo` (`OB: invitationMail.ts:48`, `OB: emailLink.ts:94`, `A&B: emailLink.ts:85`, `A&B: accessEmail.ts:7`).

What would settle it: the provider's template documentation read by someone authorized to, or a Director test on the SCRATCH project. Nothing was tried.

## Unresolved questions

1. **Database time zone.** Is the instant in the billing overview serialized in UTC? Not answerable read-only; needs one raw `owner_billing_overview` response. It decides exactly what `formatDate` prints today.
2. **Which zone is canonical for billing and removal dates:** the viewer's, UTC with a label, or a per-account zone? No account time zone was found in the reads inspected. Director decision.
3. **The five checkout rows.** The exact stored rows are not answerable read-only; needs the `audit_logs` rows for Mical's account.
4. **`generateLink` behaviour.** That it sends no email, and whether a new link cancels an earlier one, are inferred from in-repository use only.
5. **Own-mail invitations.** Sending them from OwedBook reverses "invitation mail keeps the Auth SMTP path" and needs a new secret in OwedBook. Director ruling.
6. **Subject per message** (question 10): unverified.
7. **Scope of the protected-path contract.** Does the ABM007_FINAL "No new migration" rule bind the repair work order? Questions 1 and 2 cannot be fixed without one.
8. **Which "Store removal scheduled" row to keep,** and whether "Pharmacy added" should credit the Owner or stay "System" with a "requested by" note.
9. **Owner display names.** Is `profiles.full_name` filled for Owners? It decides whether an invitation can name the inviter or only show an email.
10. **Library form behaviour** in OwedBook's sign-in and settings forms: not confirmed from documentation.
11. **Real-mode reachability** of `OB: AuditScreen.tsx` and `SettingsForm.tsx`: not confirmed.

## Glossary

| Term | Meaning |
|---|---|
| A&B | Account & Billing, repository `cyph-payment-portal-dev-v1` |
| OB | OwedBook, repository `cyph-v1-dev` |
| Service role | The server's privileged database identity. Writes made with it carry no user ID |
| `auth.uid()` | The database's answer to "which signed-in user is making this call"; null under the service role |
| RPC | A named database function called from the app |
| Audit trigger (`audit_write`) | The database rule that copies every change on a watched table into `audit_logs` |
| `audit_detail` | The function that picks the few fields of an audit row the page may see |
| `admin_audit` | The function the audit page calls to read rows |
| Whitelist | The fixed set of fields a read is allowed to return |
| Operation row | A `store_operations` record tracking one add, removal or undo from request to completion |
| Lease | A short lock so only one server process advances an operation at a time; each take and release is itself an audited update |
| Migration | A numbered SQL file that changes the database; they live in OwedBook |
| Protected path | A file or folder the ABM007_FINAL contract says must not change |
| Hosted template | The sign-in email body and subject stored in the auth provider's dashboard, not in code |
| Token hash | The one-time value in a sign-in link that the confirm page redeems |
| Mail guard | The in-app check that decides whether an address may receive mail in this environment |
| Real mode / demo mode | OwedBook's switch between live data and built-in mock data |
| Unverified | Not provable from the files read; needs a database, dashboard or documentation check |

Recon complete. No repairs started.
