"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchDashboardData } from "@/lib/dashboard/dashboard";
import { ApiError } from "@/lib/api/client";
import type { DashboardData } from "@/types/dashboard";

interface UseDashboardState {
  status: "loading" | "error" | "success";
  data: DashboardData | null;
  error: string | null;
}

export function useDashboard() {
  const [state, setState] = useState<UseDashboardState>({
    status: "loading",
    data: null,
    error: null,
  });

  const fetchAndSetState = useCallback(() => {
    fetchDashboardData()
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
