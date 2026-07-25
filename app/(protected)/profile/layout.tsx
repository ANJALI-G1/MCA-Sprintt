import { AuthGuard } from "@/components/auth/AuthGuard";
import { LockedFeatureAccess } from "@/components/auth/LockedFeatureAccess";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard
      guestFallback={
        <LockedFeatureAccess
          title="Your Profile"
          subtitle="Create an account to set up your profile."
        />
      }
    >
      {children}
    </AuthGuard>
  );
}
