"use client";

import Link from "next/link";
import { useQuizResult } from "@/hooks/useQuizResult";
import { ApiError } from "@/lib/api/client";
import { QuizResultSummary } from "@/components/quizResult/QuizResultSummary";
import { QuizReviewList } from "@/components/quizResult/QuizReviewList";
import { QuizResultSkeleton } from "@/components/quizResult/QuizResultSkeleton";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AlertIcon } from "@/components/layout/icons";

interface QuizResultViewProps {
  subjectId: string;
  chapterId: string;
  quizId: string;
  attemptId: string;
}

export function QuizResultView({ subjectId, chapterId, quizId, attemptId }: QuizResultViewProps) {
  const { status, data, error, retry } = useQuizResult(subjectId, chapterId, quizId, attemptId);

  if (status === "loading") {
    return <QuizResultSkeleton />;
  }

  if (status === "error") {
    const isNotFound = error instanceof ApiError && (error.status === 404 || error.status === 400);
    const isForbidden = error instanceof ApiError && error.status === 403;

    if (isForbidden) {
      return (
        <EmptyState
          icon={AlertIcon}
          title="You don't have access to this result"
          description="This quiz attempt belongs to a different account."
          action={
            <Link
              href={`/subjects/${subjectId}`}
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              Back to Subject
            </Link>
          }
        />
      );
    }

    if (isNotFound) {
      return (
        <EmptyState
          icon={AlertIcon}
          title="Result not found"
          description="This quiz result may have been removed, or the link is incorrect."
          action={
            <Link
              href={`/subjects/${subjectId}`}
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              Back to Subject
            </Link>
          }
        />
      );
    }

    return (
      <EmptyState
        icon={AlertIcon}
        title="Something went wrong"
        description={error instanceof ApiError ? error.message : "Please try again."}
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
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <QuizResultSummary
        title={`${data.chapterTitle} — ${data.quizTypeLabel}`}
        score={data.score}
        totalMarks={data.totalMarks}
        percentage={data.percentage}
        passed={data.passed}
        correctAnswers={data.correctAnswers}
        wrongAnswers={data.wrongAnswers}
        unanswered={data.unanswered}
        weakTopics={data.weakTopics}
      />

      <QuizReviewList review={data.review} />

      <nav
        aria-label="Result actions"
        className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-center"
      >
        {data.lessonId && (
          <Link
            href={`/subjects/${data.subjectId}/chapters/${data.chapterId}/lessons/${data.lessonId}`}
            className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
          >
            Back to Lesson
          </Link>
        )}
        <Link
          href={`/subjects/${data.subjectId}`}
          className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
        >
          Back to Chapter
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Continue Learning
        </Link>
      </nav>
    </div>
  );
}
