"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type PrefetchHandle = {
  arm?: () => void;
};

type PrefetchApi = {
  start: (opts: { delayMs: number }) => PrefetchHandle;
  onChange: (cb: (s: { status: string; label?: string }) => void) => void;
};

declare global {
  interface Window {
    fcwebEnginePrefetch?: PrefetchApi;
  }
}

export function useEnginePrefetch() {
  const [status, setStatus] = useState("idle");
  const [label, setLabel] = useState("");
  const handleRef = useRef<PrefetchHandle | null>(null);

  useEffect(() => {
    const api = window.fcwebEnginePrefetch;
    if (!api) return;

    handleRef.current = api.start({ delayMs: 1600 });
    api.onChange((s) => {
      setStatus(s.status);
      setLabel(s.status === "idle" ? "" : s.label || "");
    });
  }, []);

  const warm = useCallback(() => {
    handleRef.current?.arm?.();
  }, []);

  return { status, label, warm };
}
