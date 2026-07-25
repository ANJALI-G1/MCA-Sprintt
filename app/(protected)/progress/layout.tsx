import { AuthGuard } from "@/components/auth/AuthGuard";
import { LockedFeatureAccess } from "@/components/auth/LockedFeatureAccess";

export default function ProgressLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard
      guestFallback={
        <LockedFeatureAccess
          title="Track Your Learning Journey"
          subtitle="Save your learning journey."
        />
      }
    >
      {children}
    </AuthGuard>
  );
}
