"use client";

import { useAuth } from "@/hooks/useAuth";
import { useDashboard } from "@/hooks/useDashboard";
import { getGreeting } from "@/lib/dashboard/dashboard";
import { HomeHero } from "@/components/home/HomeHero";
import { ContinueLearning } from "@/components/dashboard/ContinueLearning";
import { SubjectsOverview } from "@/components/dashboard/SubjectsOverview";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AlertIcon } from "@/components/layout/icons";

function HomeSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <div className="h-40 animate-pulse rounded-2xl bg-muted" />
      <div className="h-32 animate-pulse rounded-2xl bg-muted" />
      <div className="h-24 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}

// Home answers "what should I study next?" — it deliberately shows only
// enough progress to guide action (the hero's small ring). Full analytics
// (stat grid, per-category bars, complete attempt history) live on the
// Progress page instead, so this stays lean rather than duplicating it.
export function AuthenticatedHomeView() {
  const { user } = useAuth();
  const { status, data, error, retry } = useDashboard();

  if (status === "loading") {
    return <HomeSkeleton />;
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
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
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

  const greeting = getGreeting(new Date());

  return (
    <div className="flex flex-col gap-8">
      <HomeHero
        greeting={greeting}
        name={user?.name ?? "Student"}
        overallPercentage={data.progress.overallPercentage}
        currentSubjectId={data.progress.currentSubject?.id ?? null}
      />
      <ContinueLearning progress={data.progress} />
      <SubjectsOverview subjects={data.subjectOverview} heading="Featured Subjects" />
      {data.recentActivity.length > 0 && (
        <RecentActivity items={data.recentActivity.slice(0, 1)} heading="Recent Quiz" />
      )}
    </div>
  );
}
