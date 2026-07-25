"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchPracticeQuestions } from "@/lib/lessons/practiceQuestions";
import type { PracticeQuestionRecord } from "@/types/practiceQuestion";

interface UsePracticeQuestionsState {
  status: "loading" | "error" | "success";
  data: PracticeQuestionRecord[] | null;
  error: unknown;
}

export function usePracticeQuestions(lessonId: string) {
  const [state, setState] = useState<UsePracticeQuestionsState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchPracticeQuestions(lessonId)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, [lessonId]);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  return state;
}
