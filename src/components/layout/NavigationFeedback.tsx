"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/Skeleton";

function NavigationFeedbackInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentUrl = `${pathname}?${searchParams?.toString() || ""}`;

  const [navigating, setNavigating] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const lastUrlRef = useRef(currentUrl);
  const overlayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failsafeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (overlayTimerRef.current) {
      clearTimeout(overlayTimerRef.current);
      overlayTimerRef.current = null;
    }
    if (failsafeTimerRef.current) {
      clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
  };

  // Clear loading state the instant the route changes
  useEffect(() => {
    if (lastUrlRef.current !== currentUrl) {
      lastUrlRef.current = currentUrl;
      clearTimers();
      setNavigating(false);
      setShowOverlay(false);
    }
  }, [currentUrl]);

  // Capture internal link clicks at 0ms before server response arrives
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        const destUrl = `${dest.pathname}${dest.search}`;
        const hereUrl = `${window.location.pathname}${window.location.search}`;
        if (destUrl === hereUrl) return;

        // Instant top progress bar (0ms)
        clearTimers();
        setNavigating(true);

        // Show skeleton overlay right away (tiny 80ms delay avoids flashing instant transitions)
        overlayTimerRef.current = setTimeout(() => {
          setShowOverlay(true);
        }, 80);

        // Failsafe clear if navigation is aborted/cancelled
        failsafeTimerRef.current = setTimeout(() => {
          setNavigating(false);
          setShowOverlay(false);
        }, 12000);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  if (!navigating) return null;

  return (
    <>
      {/* Instant 0ms top progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden bg-orange-100/70"
      >
        <div className="nav-progress-bar h-full w-2/5 bg-gradient-to-r from-[#c2410c] via-[#f9d632] to-[#c2410c]" />
      </div>

      {/* Content skeleton overlay when server takes > 80ms */}
      {showOverlay && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading page content"
          className="fixed inset-x-0 bottom-0 top-[76px] z-[90] overflow-hidden bg-white/95 backdrop-blur-[1px] md:top-[96px]"
        >
          <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 md:px-8">
            <div className="flex flex-col items-center gap-3">
              <Skeleton className="h-5 w-28 rounded-full" />
              <Skeleton className="h-9 w-2/3 max-w-md" />
              <Skeleton className="h-4 w-full max-w-sm" />
            </div>

            <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="space-y-3 rounded-2xl border border-gray-200/70 bg-white p-5 shadow-sm"
                >
                  <Skeleton className="aspect-[16/9] w-full rounded-xl" />
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-2/3" />
                </div>
              ))}
            </div>
          </div>
          <span className="sr-only">Loading next page...</span>
        </div>
      )}
    </>
  );
}

export function NavigationFeedback() {
  return (
    <Suspense fallback={null}>
      <NavigationFeedbackInner />
    </Suspense>
  );
}
