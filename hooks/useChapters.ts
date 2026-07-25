"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchChaptersData } from "@/lib/chapters/chapters";
import type { ChaptersPageData } from "@/types/chapter";

interface UseChaptersState {
  status: "loading" | "error" | "success";
  data: ChaptersPageData | null;
  error: unknown;
}

export function useChapters(subjectId: string) {
  const [state, setState] = useState<UseChaptersState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchChaptersData(subjectId)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, [subjectId]);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  const retry = useCallback(() => {
    setState({ status: "loading", data: null, error: null });
    fetchAndSetState();
  }, [fetchAndSetState]);

  return { ...state, retry };
}
