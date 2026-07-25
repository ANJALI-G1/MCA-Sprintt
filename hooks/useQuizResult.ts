"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchQuizResultData } from "@/lib/quizResult/quizResult";
import type { QuizResultPageData } from "@/types/quizResult";

interface UseQuizResultState {
  status: "loading" | "error" | "success";
  data: QuizResultPageData | null;
  error: unknown;
}

export function useQuizResult(
  subjectId: string,
  chapterId: string,
  quizId: string,
  attemptId: string
) {
  const [state, setState] = useState<UseQuizResultState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchQuizResultData(subjectId, chapterId, quizId, attemptId)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, [subjectId, chapterId, quizId, attemptId]);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  const retry = useCallback(() => {
    setState({ status: "loading", data: null, error: null });
    fetchAndSetState();
  }, [fetchAndSetState]);

  return { ...state, retry };
}
