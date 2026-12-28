"use client";

import { useEffect, useState } from "react";
import { browserApi } from "./browser";
import { ApiError } from "./http";

type State<T> = {
  path: string | null;
  data?: T;
  error?: ApiError;
};

export const useApi = <T>(path: string | null) => {
  const [state, setState] = useState<State<T>>({ path: null });

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();

    browserApi<T>(path, { signal: controller.signal })
      .then((data) => setState({ path, data }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ path, error: error instanceof ApiError ? error : new ApiError("UNKNOWN", 0) });
      });

    return () => controller.abort();
  }, [path]);

  const isCurrent = state.path === path;

  return {
    data: isCurrent ? state.data : undefined,
    error: isCurrent ? state.error : undefined,
    loading: path !== null && !isCurrent,
  };
};
