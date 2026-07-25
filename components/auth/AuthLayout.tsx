import type { ReactNode } from "react";
import { LogoMark, CheckCircleIcon } from "@/components/layout/icons";

const HIGHLIGHTS = [
  "Structured L1–L5 learning path for every subject",
  "Practice questions with detailed, option-by-option explanations",
  "Track quiz scores and progress as you go",
];

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen bg-background">
      <div className="relative hidden w-1/2 shrink-0 flex-col justify-center overflow-hidden border-r border-border bg-card px-12 lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-12 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
        />

        <div className="relative flex max-w-md flex-col gap-8">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9 text-brand" />
            <span className="text-lg font-semibold text-foreground">IGDTUW MCA Prep</span>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-semibold leading-tight text-foreground">
              Your structured path to IGDTUW MCA success.
            </h2>
            <p className="text-muted-foreground">
              Study every subject, practice with real exam-style questions, and track your
              progress every step of the way.
            </p>
          </div>

          <ul className="flex flex-col gap-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-15 text-brand">
                  <CheckCircleIcon className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-12 sm:py-16">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="rounded-full bg-brand-15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
            IGDTUW MCA Prep
          </span>
          <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
