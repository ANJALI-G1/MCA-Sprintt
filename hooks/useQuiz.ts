"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchQuizData } from "@/lib/quiz/quiz";
import type { QuizPageData } from "@/types/quiz";

interface UseQuizState {
  status: "loading" | "error" | "success";
  data: QuizPageData | null;
  error: unknown;
}

export function useQuiz(subjectId: string, chapterId: string, quizId: string) {
  const [state, setState] = useState<UseQuizState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchQuizData(subjectId, chapterId, quizId)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, [subjectId, chapterId, quizId]);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  const retry = useCallback(() => {
    setState({ status: "loading", data: null, error: null });
    fetchAndSetState();
  }, [fetchAndSetState]);

  return { ...state, retry };
}
