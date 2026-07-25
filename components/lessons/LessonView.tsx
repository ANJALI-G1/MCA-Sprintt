"use client";

import { useState } from "react";
import Link from "next/link";
import { useLesson } from "@/hooks/useLesson";
import { useAuth } from "@/hooks/useAuth";
import { ApiError } from "@/lib/api/client";
import { LessonHeader } from "@/components/lessons/LessonHeader";
import { LessonContent } from "@/components/lessons/LessonContent";
import { LessonNavigation } from "@/components/lessons/LessonNavigation";
import { LessonSkeleton } from "@/components/lessons/LessonSkeleton";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { GuestQuizPrompt } from "@/components/auth/GuestQuizPrompt";
import { AlertIcon, ArrowRightIcon, LockIcon } from "@/components/layout/icons";

const QUIZ_TYPE_LABEL: Record<"partQuiz" | "chapterAssessment", string> = {
  partQuiz: "Part Quiz",
  chapterAssessment: "Chapter Assessment",
};

interface LessonViewProps {
  subjectId: string;
  chapterId: string;
  lessonId: string;
}

export function LessonView({ subjectId, chapterId, lessonId }: LessonViewProps) {
  const { status, data, error, retry } = useLesson(subjectId, chapterId, lessonId);
  const { user } = useAuth();
  const [showQuizPrompt, setShowQuizPrompt] = useState(false);

  if (status === "loading") {
    return <LessonSkeleton />;
  }

  if (status === "error") {
    const isNotFound = error instanceof ApiError && (error.status === 404 || error.status === 400);

    if (isNotFound) {
      return (
        <EmptyState
          icon={AlertIcon}
          title="Lesson not found"
          description="This lesson may have been removed, or the link is incorrect."
          action={
            <Link
              href="/subjects"
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              Back to Subjects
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
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <LessonHeader
        subjectId={data.subject.id}
        subjectName={data.subject.name}
        chapterTitle={data.chapter.title}
        levelNumber={data.lesson.levelNumber}
      />
      <LessonContent
        studyContent={data.lesson.content.studyContent}
        theoryNotes={data.lesson.content.theoryNotes}
        examples={data.lesson.content.examples}
      />

      {data.lesson.quizId && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-20 bg-card p-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">
            {data.lesson.quiz ? QUIZ_TYPE_LABEL[data.lesson.quiz.quizType] : "Quiz"}
          </span>
          <h2 className="text-lg font-semibold text-foreground">Ready to test yourself?</h2>

          {data.lesson.quiz && (
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm text-muted-foreground">
              <span>{data.lesson.quiz.totalQuestions} Questions</span>
              {data.lesson.quiz.durationMinutes != null && (
                <span>Estimated Time: {data.lesson.quiz.durationMinutes} min</span>
              )}
            </div>
          )}

          {!user && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              <LockIcon className="h-3 w-3" />
              Requires a free account
            </span>
          )}

          {user ? (
            <Link
              href={`/subjects/${data.subject.id}/chapters/${data.chapter.id}/quiz/${data.lesson.quizId}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              Start Quiz
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setShowQuizPrompt(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              Start Quiz
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      <LessonNavigation
        subjectId={data.subject.id}
        chapterId={data.chapter.id}
        previousLesson={data.previousLesson}
        nextLesson={data.nextLesson}
      />

      {showQuizPrompt && data.lesson.quizId && (
        <GuestQuizPrompt
          redirectTo={`/subjects/${data.subject.id}/chapters/${data.chapter.id}/quiz/${data.lesson.quizId}`}
          onClose={() => setShowQuizPrompt(false)}
        />
      )}
    </div>
  );
}
