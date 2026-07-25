"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/hooks/useQuiz";
import { useQuizSession } from "@/hooks/useQuizSession";
import { useQuizSubmission } from "@/hooks/useQuizSubmission";
import { ApiError } from "@/lib/api/client";
import { QuizHeader } from "@/components/quiz/QuizHeader";
import { QuizQuestionCard } from "@/components/quiz/QuizQuestionCard";
import { QuizNavigation } from "@/components/quiz/QuizNavigation";
import { QuizSubmitConfirmDialog } from "@/components/quiz/QuizSubmitConfirmDialog";
import { QuizSkeleton } from "@/components/quiz/QuizSkeleton";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { FormError } from "@/components/auth/FormError";
import { AlertIcon } from "@/components/layout/icons";
import type { QuizPageData } from "@/types/quiz";

const QUIZ_TYPE_LABEL: Record<"partQuiz" | "chapterAssessment", string> = {
  partQuiz: "Part Quiz",
  chapterAssessment: "Chapter Assessment",
};

interface QuizViewProps {
  subjectId: string;
  chapterId: string;
  quizId: string;
}

export function QuizView({ subjectId, chapterId, quizId }: QuizViewProps) {
  const { status, data, error, retry } = useQuiz(subjectId, chapterId, quizId);

  if (status === "loading") {
    return <QuizSkeleton />;
  }

  if (status === "error") {
    const isNotFound = error instanceof ApiError && (error.status === 404 || error.status === 400);

    if (isNotFound) {
      return (
        <EmptyState
          icon={AlertIcon}
          title="Quiz not found"
          description="This quiz may have been removed, or the link is incorrect."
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
    <QuizSessionView subjectId={subjectId} chapterId={chapterId} quizId={quizId} data={data} />
  );
}

interface QuizSessionViewProps {
  subjectId: string;
  chapterId: string;
  quizId: string;
  data: QuizPageData;
}

function QuizSessionView({ subjectId, chapterId, quizId, data }: QuizSessionViewProps) {
  const router = useRouter();
  const {
    currentIndex,
    answers,
    selectOption,
    goNext,
    goPrevious,
    unansweredCount,
    isFirstQuestion,
    isLastQuestion,
  } = useQuizSession(data.questions);
  const { status: submissionStatus, error: submissionError, submit } = useQuizSubmission(quizId);
  const [showConfirm, setShowConfirm] = useState(false);

  const currentQuestion = data.questions[currentIndex];

  async function performSubmit() {
    setShowConfirm(false);
    const result = await submit(answers);
    if (result) {
      router.push(
        `/subjects/${subjectId}/chapters/${chapterId}/quiz/${quizId}/results/${result.attemptId}`
      );
    }
  }

  function handleSubmitClick() {
    if (unansweredCount > 0) {
      setShowConfirm(true);
    } else {
      performSubmit();
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <QuizHeader
        title={`${data.chapterTitle} — ${QUIZ_TYPE_LABEL[data.quiz.quizType]}`}
        currentQuestionNumber={currentIndex + 1}
        totalQuestions={data.questions.length}
      />

      <QuizQuestionCard
        question={currentQuestion}
        selectedOptionId={answers[currentQuestion.id]}
        onSelect={(optionId) => selectOption(currentQuestion.id, optionId)}
      />

      <FormError
        message={
          submissionStatus === "error"
            ? submissionError instanceof ApiError
              ? submissionError.message
              : "Something went wrong submitting your quiz. Please try again."
            : null
        }
      />

      <QuizNavigation
        isFirstQuestion={isFirstQuestion}
        isLastQuestion={isLastQuestion}
        onPrevious={goPrevious}
        onNext={goNext}
        onSubmit={handleSubmitClick}
        isSubmitting={submissionStatus === "submitting"}
      />

      {showConfirm && (
        <QuizSubmitConfirmDialog
          unansweredCount={unansweredCount}
          onCancel={() => setShowConfirm(false)}
          onConfirm={performSubmit}
        />
      )}
    </div>
  );
}
