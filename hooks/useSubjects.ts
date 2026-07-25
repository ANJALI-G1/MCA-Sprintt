"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchSubjectsData } from "@/lib/subjects/subjects";
import { ApiError } from "@/lib/api/client";
import type { SubjectsData } from "@/lib/subjects/subjects";

interface UseSubjectsState {
  status: "loading" | "error" | "success";
  data: SubjectsData | null;
  error: string | null;
}

export function useSubjects() {
  const [state, setState] = useState<UseSubjectsState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchSubjectsData()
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
