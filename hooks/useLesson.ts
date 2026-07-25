"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchLessonData } from "@/lib/lessons/lessons";
import type { LessonPageData } from "@/types/lesson";

interface UseLessonState {
  status: "loading" | "error" | "success";
  data: LessonPageData | null;
  error: unknown;
}

export function useLesson(subjectId: string, chapterId: string, lessonId: string) {
  const [state, setState] = useState<UseLessonState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchLessonData(subjectId, chapterId, lessonId)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, [subjectId, chapterId, lessonId]);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  const retry = useCallback(() => {
    setState({ status: "loading", data: null, error: null });
    fetchAndSetState();
  }, [fetchAndSetState]);

  return { ...state, retry };
}
