"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchProgressData } from "@/lib/progress/progress";
import { ApiError } from "@/lib/api/client";
import type { ProgressPageData } from "@/types/progress";

interface UseProgressState {
  status: "loading" | "error" | "success";
  data: ProgressPageData | null;
  error: string | null;
}

export function useProgress() {
  const [state, setState] = useState<UseProgressState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchProgressData()
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((err) => {
        setState({
          status: "error",
          data: null,
          error:
            err instanceof ApiError ? err.message : "Something went wrong. Please try again.",
        });
      });
  }, []);

  useEffect(() => {
    fetchAndSetState();
  }, [fetchAndSetState]);

  const retry = useCallback(() => {
    setState({ status: "loading", data: null, error: null });
    fetchAndSetState();
  }, [fetchAndSetState]);

  return { ...state, retry };
}
