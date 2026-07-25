"use client";

import { useProgress } from "@/hooks/useProgress";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { QuizAttemptHistory } from "@/components/progress/QuizAttemptHistory";
import { AchievementsSection } from "@/components/dashboard/AchievementsSection";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AlertIcon } from "@/components/layout/icons";

function ProgressSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <div className="h-32 animate-pulse rounded-2xl bg-muted" />
      <div className="h-32 animate-pulse rounded-2xl bg-muted" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
      <div className="h-48 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}

export function ProgressView() {
  const { status, data, error, retry } = useProgress();

  if (status === "loading") {
    return <ProgressSkeleton />;
  }

  if (status === "error") {
    return (
      <EmptyState
        icon={AlertIcon}
        title="Something went wrong"
        description={error ?? "Please try again."}
        action={
          <button
            type="button"
            onClick={retry}
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
          >
            Try again
          </button>
        }
      />
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <ProgressOverview progress={data.progress} />
      <QuickStats progress={data.progress} quizzesAttempted={data.quizzesAttempted} />
      <QuizAttemptHistory items={data.attemptHistory} />
      <AchievementsSection />
    </div>
  );
}
