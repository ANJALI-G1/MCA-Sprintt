"use client";

import { useCallback, useMemo, useState } from "react";
import type { QuizQuestion } from "@/types/quiz";

export function useQuizSession(questions: QuizQuestion[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const selectOption = useCallback((questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
  }, [questions.length]);

  const goPrevious = useCallback(() => {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }, []);

  const unansweredCount = useMemo(
    () => questions.filter((question) => !answers[question.id]).length,
    [questions, answers]
  );

  return {
    currentIndex,
    answers,
    selectOption,
    goNext,
    goPrevious,
    unansweredCount,
    isFirstQuestion: currentIndex === 0,
    isLastQuestion: currentIndex === questions.length - 1,
  };
}
