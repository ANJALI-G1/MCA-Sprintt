"use client";

import { useAuth } from "@/hooks/useAuth";
import { AccountActions } from "@/components/profile/AccountActions";

const ROLE_LABEL: Record<"student" | "admin", string> = {
  student: "Student",
  admin: "Administrator",
};

export function ProfileView() {
  const { user } = useAuth();

  // AuthGuard (app/(protected)/layout.tsx) already guarantees a loaded,
  // non-null user before this page renders — this is just a safety net.
  if (!user) {
    return null;
  }

  const initial = user.name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <section
        aria-labelledby="profile-heading"
        className="flex flex-col items-center gap-4 rounded-2xl border border-brand-20 bg-card p-8 text-center sm:flex-row sm:text-left"
      >
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-15 text-2xl font-semibold text-brand ring-1 ring-brand-30">
          {initial}
        </div>
        <div className="flex flex-col gap-1">
          <h1 id="profile-heading" className="text-xl font-semibold text-foreground">
            {user.name}
          </h1>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </section>

      <section aria-labelledby="account-details-heading" className="flex flex-col gap-4">
        <h2 id="account-details-heading" className="text-lg font-semibold text-foreground">
          Account Details
        </h2>
        <dl className="flex flex-col divide-y divide-border-subtle rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm font-medium text-foreground">Full name</dt>
            <dd className="text-sm text-muted-foreground">{user.name}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm font-medium text-foreground">Email</dt>
            <dd className="text-sm text-muted-foreground">{user.email}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm font-medium text-foreground">Account type</dt>
            <dd className="text-sm text-muted-foreground">{ROLE_LABEL[user.role]}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm font-medium text-foreground">Sign-in method</dt>
            <dd className="text-sm text-muted-foreground">Email &amp; Password</dd>
          </div>
        </dl>
      </section>

      <AccountActions />
    </div>
  );
}
