"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { LIVE_SESSION_VIDEOS } from "@/lib/defaults";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";

export function LiveSessions() {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Automatically pause mobile slider while a video is actively playing
  const { index, setIndex, prev, next, pauseHandlers } = useMobileAutoScroll(
    LIVE_SESSION_VIDEOS.length,
    { intervalMs: 2500, maxWidthPx: 767, paused: activeId !== null }
  );

  return (
    <section className="w-full bg-white px-4 py-14 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-orange-500 md:text-4xl">
            Watch Our Latest Live Sessions
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-[#c2410c] to-[#f9d632]" />
        </div>

        {/* Mobile auto-scrolling slider when more than 1 video */}
        <div className="relative mx-auto max-w-md md:hidden" {...pauseHandlers}>
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {LIVE_SESSION_VIDEOS.map((video) => (
                <div key={video.id} className="w-full shrink-0 p-1">
                  <VideoCard
                    video={video}
                    isPlaying={activeId === video.id}
                    onPlay={() => setActiveId(video.id)}
                  />
                </div>
              ))}
            </div>
          </div>

          {LIVE_SESSION_VIDEOS.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  setActiveId(null);
                  prev();
                }}
                aria-label="Previous live session"
                className="absolute -left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-orange-500 shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveId(null);
                  next();
                }}
                aria-label="Next live session"
                className="absolute -right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-orange-500 shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="mt-5 flex items-center justify-center gap-2">
                {LIVE_SESSION_VIDEOS.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setActiveId(null);
                      setIndex(i);
                    }}
                    aria-label={`View ${v.title}`}
                    className={`h-2.5 rounded-full transition-all ${
                      i === index ? "w-6 bg-orange-500" : "w-2.5 bg-orange-200"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Desktop 3-column grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {LIVE_SESSION_VIDEOS.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              isPlaying={activeId === video.id}
              onPlay={() => setActiveId(video.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoCard({
  video,
  isPlaying,
  onPlay,
}: {
  video: { id: string; title: string };
  isPlaying: boolean;
  onPlay: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_12px_34px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
      <div className="aspect-video w-full bg-black">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video: ${video.title}`}
            className="group relative block h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              width={480}
              height={360}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/25">
              <span className="flex h-12 w-[68px] items-center justify-center rounded-xl bg-red-600 shadow-lg transition group-hover:scale-110">
                <Play className="h-6 w-6 fill-white text-white" />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
