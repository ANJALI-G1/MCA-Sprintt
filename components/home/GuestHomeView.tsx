"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchSubjectsData } from "@/lib/subjects/subjects";
import { SubjectsOverview } from "@/components/dashboard/SubjectsOverview";
import { ArrowRightIcon } from "@/components/layout/icons";
import type { SubjectOverviewItem } from "@/types/dashboard";

const LEARNING_FLOW = ["Subjects", "Chapters", "Lessons", "Quizzes"];
const MAX_FEATURED_SUBJECTS = 4;

// Guest Home stays intentionally short: a welcome/CTA section, a one-line
// "how it works" flow, and a handful of real subjects — not a marketing
// site. Guests can already read lessons without an account; Home's job is
// just to point them at Subjects immediately.
export function GuestHomeView() {
  const [subjects, setSubjects] = useState<SubjectOverviewItem[] | null>(null);

  useEffect(() => {
    fetchSubjectsData()
      .then((data) => setSubjects(data.subjects.slice(0, MAX_FEATURED_SUBJECTS)))
      .catch(() => setSubjects([]));
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <section className="relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-border bg-card p-8 text-center md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
        />
        <span className="relative rounded-full bg-brand-15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
          IGDTUW MCA Prep
        </span>
        <h1 className="relative text-2xl font-semibold text-foreground md:text-3xl">
          Welcome — start learning right away.
        </h1>
        <p className="relative max-w-lg text-sm text-muted-foreground md:text-base">
          Study every subject and practice with real exam-style questions — free to explore, no
          account required.
        </p>
        <div className="relative mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/subjects"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Start Learning
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:border-border-strong hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Create Account
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-foreground">How it works</h2>
        <div className="flex flex-wrap items-center gap-2">
          {LEARNING_FLOW.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-full bg-brand-15 px-3 py-1.5 text-sm font-medium text-brand">
                {step}
              </span>
              {index < LEARNING_FLOW.length - 1 && (
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </section>

      {subjects === null ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: MAX_FEATURED_SUBJECTS }).map((_, index) => (
            <div key={index} className="h-40 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : (
        <SubjectsOverview subjects={subjects} heading="Featured Subjects" />
      )}
    </div>
  );
}
