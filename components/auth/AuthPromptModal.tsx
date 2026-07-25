import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { CheckCircleIcon, XIcon } from "@/components/layout/icons";

interface AuthPromptModalProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: ReactNode;
  subtitle: string;
  benefits?: string[];
  redirectTo: string;
  onClose: () => void;
  primaryLabel?: string;
}

const DEFAULT_BENEFITS = [
  "Attempt quizzes",
  "Track your progress",
  "View quiz history",
  "Continue learning across devices",
];

// Shared shell behind every "guest tried a protected action" moment —
// the quiz-gate prompt and locked-navigation clicks both use this, so the
// modal itself (and its redirect-back-after-auth behavior) only exists once.
export function AuthPromptModal({
  icon: Icon,
  title,
  subtitle,
  benefits = DEFAULT_BENEFITS,
  redirectTo,
  onClose,
  primaryLabel = "Create Free Account",
}: AuthPromptModalProps) {
  const redirectParam = `?redirect=${encodeURIComponent(redirectTo)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-prompt-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div className="relative w-full max-w-sm rounded-2xl border border-brand-20 bg-card p-6 shadow-2xl shadow-black/40">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <XIcon className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center gap-4 pt-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-15 text-brand">
            <Icon className="h-6 w-6" />
          </div>

          <div className="flex flex-col gap-1">
            <h2 id="auth-prompt-title" className="text-lg font-semibold text-foreground">
              {title}
            </h2>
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

          <div className="mt-2 flex w-full flex-col gap-3">
            <Link
              href={`/register${redirectParam}`}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              {primaryLabel}
            </Link>
            <Link
              href={`/login${redirectParam}`}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:border-border-strong hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              Log In
            </Link>
          </div>

          <p className="text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={`/login${redirectParam}`}
              className="font-medium text-brand hover:text-brand-80"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
