"use client";

import { useEffect, useState } from "react";

/**
 * Advances a mobile carousel automatically when `count > 1`.
 * Respects `prefers-reduced-motion`, pauses on interaction (`paused`),
 * and only runs below the specified max viewport width (default: 767px).
 */
export function useMobileAutoScroll(
  count: number,
  options?: { intervalMs?: number; maxWidthPx?: number; paused?: boolean }
) {
  const intervalMs = options?.intervalMs ?? 4000;
  const maxWidthPx = options?.maxWidthPx ?? 767;
  const externalPaused = options?.paused ?? false;

  const [index, setIndex] = useState(0);
  const [interactedPaused, setInteractedPaused] = useState(false);

  useEffect(() => {
    if (count <= 1) {
      setIndex(0);
      return;
    }
    if (externalPaused || interactedPaused) return;

    const mq = window.matchMedia(`(max-width: ${maxWidthPx}px)`);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let timer: ReturnType<typeof setInterval> | null = null;

    const sync = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (mq.matches && !reduced.matches) {
        timer = setInterval(() => {
          setIndex((prev) => (prev + 1) % count);
        }, intervalMs);
      }
    };

    sync();
    mq.addEventListener("change", sync);
    reduced.addEventListener("change", sync);

    return () => {
      if (timer) clearInterval(timer);
      mq.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [count, intervalMs, maxWidthPx, externalPaused, interactedPaused]);

  const safeIndex = count > 0 ? index % count : 0;

  return {
    index: safeIndex,
    setIndex,
    prev: () => setIndex((i) => (i - 1 + count) % count),
    next: () => setIndex((i) => (i + 1) % count),
    pauseHandlers: {
      onMouseEnter: () => setInteractedPaused(true),
      onMouseLeave: () => setInteractedPaused(false),
      onTouchStart: () => setInteractedPaused(true),
      onTouchEnd: () => setInteractedPaused(false),
      onFocusCapture: () => setInteractedPaused(true),
      onBlurCapture: () => setInteractedPaused(false),
    },
  };
}
