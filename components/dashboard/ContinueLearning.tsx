import Link from "next/link";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { TargetIcon, ArrowRightIcon } from "@/components/layout/icons";
import type { ProgressSummary } from "@/types/dashboard";

export function ContinueLearning({ progress }: { progress: ProgressSummary }) {
  const { currentSubject, currentChapter, currentLesson, totalLessons, completedLessons } =
    progress;

  if (totalLessons === 0) {
    return (
      <section aria-labelledby="continue-learning-heading">
        <h2 id="continue-learning-heading" className="sr-only">
          Continue Learning
        </h2>
        <EmptyState
          icon={TargetIcon}
          title="Content is on its way"
          description="Lessons haven't been published yet. Check back soon to start your first chapter."
        />
      </section>
    );
  }

  if (!currentLesson) {
    // `currentLesson` can be null for more than one reason (all lessons done but
    // the chapter's assessment isn't passed yet, or the current chapter simply has
    // no lessons authored yet) — `/api/progress` doesn't tell us which. Rather than
    // guess at that distinction (which would mean re-deriving backend completion
    // logic on the frontend), the copy stays honest for either case: it states the
    // real numbers and never claims "complete" unless completedLessons === totalLessons.
    const isFullyComplete = completedLessons === totalLessons;

    return (
      <section aria-labelledby="continue-learning-heading">
        <h2 id="continue-learning-heading" className="sr-only">
          Continue Learning
        </h2>
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <p className="text-lg font-semibold text-foreground">
            {isFullyComplete
              ? "You've completed every lesson available right now."
              : "Nothing new to continue right now."}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {completedLessons}/{totalLessons} lessons completed so far — check back as more
            content and assessments become available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="continue-learning-heading"
      className="flex flex-col gap-5 rounded-2xl border border-brand-20 bg-card p-6 md:flex-row md:items-center md:justify-between md:p-7"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-15 text-brand">
          <TargetIcon className="h-6 w-6" />
        </div>
        <div className="flex flex-col gap-1">
          <h2
            id="continue-learning-heading"
            className="text-xs font-semibold uppercase tracking-wide text-brand"
          >
            Continue Learning
          </h2>
          <span className="text-base font-semibold text-foreground">
            {currentChapter?.title}
          </span>
          <span className="text-sm text-muted-foreground">
            {currentSubject?.name} · Level {currentLesson.levelNumber}
          </span>
        </div>
      </div>
      <Link
        href={currentSubject ? `/subjects/${currentSubject.id}` : "/subjects"}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        Continue
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </section>
  );
}
