# Contract note: invitation email plain-text address (ruling D-15)

**Recorded:** 3 December 2026, on the customer-feedback-01 branch. **Ruling:** Director, D-15, 2 December 2026.

**Applies to:** `agent_docs/ACTIONS/ABM007_FINAL/CONTRACTS/EMAIL_AND_STRIPE.md` (in Account & Billing), section 1, rule 5. That contract file is not edited; this note stands beside it in the customer-feedback work-order folder.

Rule 5 says: "One link only." By the Director's ruling D-15 of 2 December 2026, the dedicated invitation email is an explicit exception in one respect: it carries exactly one token-bearing action link, and additionally shows this app's own public address as plain text for recovery when that link has expired. The address is the build's fixed origin. It carries no token, is not customer-controlled, and is the only other address in the message. Rule 5 is otherwise unchanged and still governs the hosted sign-in template.

**How the candidate meets it:** OwedBook `src/server/invitationEmail.ts` builds the dedicated invitation email with one token-bearing button link and the app's fixed public address as plain text. The engineering checks are listed in the Return 02 and Return 03 responses in `agent_docs/RESPONSES/`. No real email was sent; the rendered message has not been checked in a mail client.
