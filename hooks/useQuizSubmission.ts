"use client";

import { useCallback, useState } from "react";
import { submitQuizAttempt } from "@/lib/quiz/quiz";
import type { QuizSubmissionResult } from "@/types/quiz";

interface UseQuizSubmissionState {
  status: "idle" | "submitting" | "submitted" | "error";
  error: unknown;
}

export function useQuizSubmission(quizId: string) {
  const [state, setState] = useState<UseQuizSubmissionState>({
    status: "idle",
    error: null,
  });

  const submit = useCallback(
    async (answers: Record<string, string>): Promise<QuizSubmissionResult | null> => {
      setState({ status: "submitting", error: null });

      const payload = Object.entries(answers).map(([questionId, selectedOptionId]) => ({
        questionId,
        selectedOptionId,
      }));

      try {
        const result = await submitQuizAttempt(quizId, payload);
        setState({ status: "submitted", error: null });
        return result;
      } catch (error) {
        setState({ status: "error", error });
        return null;
      }
    },
    [quizId]
  );

  return { ...state, submit };
}
