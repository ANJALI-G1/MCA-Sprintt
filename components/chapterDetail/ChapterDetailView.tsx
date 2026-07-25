"use client";

import Link from "next/link";
import { useChapterDetail } from "@/hooks/useChapterDetail";
import { ApiError } from "@/lib/api/client";
import { formatLessonLabel } from "@/lib/lessons/lessons";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AlertIcon, ArrowRightIcon, ChevronIcon } from "@/components/layout/icons";

interface ChapterDetailViewProps {
  subjectId: string;
  chapterId: string;
}

// New intermediate screen between Subject → Chapter → Lesson so the Chapter
// Assessment (previously reachable only by knowing its quizId directly) has
// a discoverable entry point. Deliberately simple: no lock/progress state
// per lesson — Part Quiz already ships with Start Quiz always available
// regardless of prior progress (Quiz.unlockRule is schema-only, unenforced),
// so this page doesn't invent client-side gating either.
export function ChapterDetailView({ subjectId, chapterId }: ChapterDetailViewProps) {
  const { status, data, error, retry } = useChapterDetail(subjectId, chapterId);

  if (status === "loading") {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="h-8 w-1/2 animate-pulse rounded-lg bg-muted" />
        <div className="h-40 animate-pulse rounded-2xl border border-border bg-muted/40" />
      </div>
    );
  }

  if (status === "error") {
    const isNotFound = error instanceof ApiError && (error.status === 404 || error.status === 400);

    return (
      <EmptyState
        icon={AlertIcon}
        title={isNotFound ? "Chapter not found" : "Something went wrong"}
        description={
          isNotFound
            ? "This chapter may have been removed, or the link is incorrect."
            : error instanceof ApiError
              ? error.message
              : "Please try again."
        }
        action={
          isNotFound ? (
            <Link
              href={`/subjects/${subjectId}`}
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              Back to Chapters
            </Link>
          ) : (
            <button
              type="button"
              onClick={retry}
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              Try again
            </button>
          )
        }
      />
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/subjects" className="transition-colors duration-150 hover:text-foreground">
            Subjects
          </Link>
          <ChevronIcon className="h-3.5 w-3.5 rotate-180 text-muted-foreground" />
          <Link href={`/subjects/${subjectId}`} className="transition-colors duration-150 hover:text-foreground">
            {data.subjectName}
          </Link>
        </nav>
        <h1 className="text-2xl font-semibold text-foreground md:text-3xl">{data.chapter.title}</h1>
      </header>

      <section aria-labelledby="lessons-heading" className="flex flex-col gap-3">
        <h2 id="lessons-heading" className="text-lg font-semibold text-foreground">
          Lessons
        </h2>

        {data.lessons.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-8 text-center text-sm text-muted-foreground">
            No lessons published yet.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {data.lessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/subjects/${subjectId}/chapters/${chapterId}/lessons/${lesson.id}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 outline-none transition-colors duration-150 hover:border-brand-30 focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <span className="text-sm font-medium text-foreground">{formatLessonLabel(lesson.levelNumber)}</span>
                <ArrowRightIcon className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            ))}
          </div>
        )}
      </section>

      {data.assessmentQuizId && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-brand-20 bg-card p-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">Chapter Assessment</span>
          <h2 className="text-lg font-semibold text-foreground">Ready to test the whole chapter?</h2>
          <Link
            href={`/subjects/${subjectId}/chapters/${chapterId}/quiz/${data.assessmentQuizId}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Start Chapter Assessment
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
