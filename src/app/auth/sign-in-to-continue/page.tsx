import { PublicShell } from "@/components/portal/PublicShell";
import { SignInToContinue } from "@/components/auth/AuthPages";

// Customer feedback (CF-04, S-2): every sign-in page tab reads "<page> · <app> · Pharmacy Books" in both apps.
export const metadata = { title: "Sign in to continue · Account & Billing · Pharmacy Books" };

export default function SignInToContinuePage() {
  return <PublicShell><SignInToContinue /></PublicShell>;
}
