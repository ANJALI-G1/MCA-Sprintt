"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchChapterDetailData } from "@/lib/chapters/chapterDetail";
import type { ChapterDetailPageData } from "@/types/chapterDetail";

interface UseChapterDetailState {
  status: "loading" | "error" | "success";
  data: ChapterDetailPageData | null;
  error: unknown;
}

export function useChapterDetail(subjectId: string, chapterId: string) {
  const [state, setState] = useState<UseChapterDetailState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchChapterDetailData(subjectId, chapterId)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, [subjectId, chapterId]);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  const retry = useCallback(() => {
    setState({ status: "loading", data: null, error: null });
    fetchAndSetState();
  }, [fetchAndSetState]);

  return { ...state, retry };
}
