"use client";

import { useEffect, useRef, useState } from "react";
import { formatINR } from "@/lib/course-pricing";

interface AnimatedPriceProps {
  value: number;
  prefix?: string;
  className?: string;
  durationMs?: number;
}

/**
 * Smoothly rolls INR values with an ease-out transition and respects
 * prefers-reduced-motion. Uses tabular-nums so digits never jitter.
 */
export function AnimatedPrice({
  value,
  prefix = "",
  className = "",
  durationMs = 380,
}: AnimatedPriceProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [bumpKey, setBumpKey] = useState(0);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const start = prevValueRef.current;
    const end = value;
    if (start === end) return;

    prevValueRef.current = end;
    setBumpKey((k) => k + 1);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || durationMs <= 0) {
      setDisplayValue(end);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(start + (end - start) * eased);
      setDisplayValue(current);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(end);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return (
    <span
      key={bumpKey}
      className={`price-pop inline-block tabular-nums ${className}`}
    >
      {prefix}
      {formatINR(displayValue)}
    </span>
  );
}
