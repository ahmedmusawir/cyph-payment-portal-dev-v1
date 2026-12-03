import { PublicShell } from "@/components/portal/PublicShell";
import { HandoffRecovery } from "@/components/auth/AuthPages";
import { DEFAULT_RETURN } from "@/lib/appIdentity";

// Customer feedback (CF-04, S-2): every sign-in page tab reads "<page> · <app> · Pharmacy Books" in both apps.
export const metadata = { title: "Try again · Account & Billing · Pharmacy Books" };

// Generic by design: the page never says which check failed (AUTH_HANDOFF_CONTRACT §6).
export default function HandoffRecoveryPage() {
  return <PublicShell><HandoffRecovery startHref={`/api/handoff/start?return=${encodeURIComponent(DEFAULT_RETURN)}`} /></PublicShell>;
}
