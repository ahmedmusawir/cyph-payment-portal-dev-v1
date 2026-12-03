import { PublicShell } from "@/components/portal/PublicShell";
import { LinkExpired } from "@/components/auth/AuthPages";

// Customer feedback (CF-04, S-2): every sign-in page tab reads "<page> · <app> · Pharmacy Books" in both apps.
export const metadata = { title: "Sign-in link expired · Account & Billing · Pharmacy Books" };

export default function LinkExpiredPage() {
  return <PublicShell><LinkExpired /></PublicShell>;
}
