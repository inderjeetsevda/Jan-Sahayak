
import { UserX } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthLink } from "@/components/auth/parts";
import { safeReturnTo } from "@/lib/authReturnTo";

export function UserNotRegistered() {
  const returnTo = safeReturnTo();

  return (
    <AuthLayout
      icon={UserX}
      title="Account not registered"
      subtitle="Welcome to JanSahayak"
    >
      <div className="space-y-5 text-center">
        <p className="text-sm leading-6 text-muted-foreground">
          Your account is not registered with JanSahayak yet.
          Please create an account to access our services.
        </p>

        <AuthLink
          to="/register"
          returnTo={returnTo}
          className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Create an account
        </AuthLink>

        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <AuthLink to="/login" returnTo={returnTo}>
            Sign in
          </AuthLink>
        </p>
      </div>
    </AuthLayout>
  );
}
