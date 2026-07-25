"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LockIcon, CheckCircleIcon } from "@/components/layout/icons";

const DEFAULT_BENEFITS = [
  "Attempt quizzes",
  "Track your progress",
  "Continue where you left off",
  "View quiz history",
  "Access your personalized dashboard",
];

interface LockedFeatureAccessProps {
  title: string;
  subtitle: string;
  benefits?: string[];
}

// Reuses the same visual recipe as GuestQuizPrompt (brand icon circle,
// checkmark benefit list, two-button stack) as a full-page invitation
// instead of a modal — rendered inside AppShell (Header/Sidebar stay
// visible) so guests still see where they are, not a dead end.
export function LockedFeatureAccess({
  title,
  subtitle,
  benefits = DEFAULT_BENEFITS,
}: LockedFeatureAccessProps) {
  const pathname = usePathname();
  const redirectParam = `?redirect=${encodeURIComponent(pathname)}`;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-brand-20 bg-card p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-15 text-brand">
        <LockIcon className="h-7 w-7" />
      </div>

      <div className="flex flex-col gap-1.5">
        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
        <p className="mt-1 text-sm font-medium text-foreground">Create a free account to:</p>
      </div>

      <ul className="flex w-full flex-col gap-2 text-left">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-2.5 text-sm text-foreground/90">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-15 text-brand">
              <CheckCircleIcon className="h-3.5 w-3.5" />
            </span>
            {benefit}
          </li>
        ))}
      </ul>

      <div className="flex w-full flex-col gap-3">
        <Link
          href={`/register${redirectParam}`}
          className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Create Free Account
        </Link>
        <Link
          href={`/login${redirectParam}`}
          className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:border-border-strong hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Log In
        </Link>
      </div>
    </div>
  );
}
