"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { LogoutButton } from "@/components/auth/LogoutButton";

export function AccountActions() {
  const { user } = useAuth();

  return (
    <nav
      aria-label="Account actions"
      className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-center"
    >
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        Return to Home
      </Link>
      {user ? (
        <LogoutButton />
      ) : (
        <Link
          href="/login"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Log In
        </Link>
      )}
    </nav>
  );
}
