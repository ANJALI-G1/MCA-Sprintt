"use client";

import { usePracticeQuestions } from "@/hooks/usePracticeQuestions";
import { PracticeQuestionCard } from "@/components/lessons/PracticeQuestionCard";

interface PracticeQuestionsProps {
  lessonId: string;
}

// Kept deliberately separate from the Quiz card in LessonView — practice
// questions are ungraded/no-timer/immediate-feedback, Part Quiz is
// exam-style with submission and negative marking. Fetches independently of
// useLesson so the existing lesson data flow is untouched.
export function PracticeQuestions({ lessonId }: PracticeQuestionsProps) {
  const { status, data } = usePracticeQuestions(lessonId);

  if (status === "loading") {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">Practice Questions</h2>
        <div className="h-24 animate-pulse rounded-2xl border border-border bg-muted/40" />
      </section>
    );
  }

  // Fails silently (no error banner) rather than blocking the rest of the
  // lesson page — practice questions are a supplementary section, not the
  // primary content this page exists to show.
  if (status === "error" || !data || data.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="practice-questions-heading" className="flex flex-col gap-4">
      <h2 id="practice-questions-heading" className="text-lg font-semibold text-foreground">
        Practice Questions
      </h2>
      <div className="flex flex-col gap-4">
        {data.map((question, index) => (
          <PracticeQuestionCard key={question._id} index={index + 1} question={question} />
        ))}
      </div>
    </section>
  );
}
