"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";
import type { Article } from "@/types/database";

export function LatestBlogs({ articles }: { articles: Article[] }) {
  const { index, setIndex, prev, next, pauseHandlers } = useMobileAutoScroll(
    articles.length,
    { intervalMs: 2500, maxWidthPx: 767 }
  );

  if (!articles || articles.length === 0) return null;

  return (
    <section className="w-full bg-gray-50/70 px-4 py-14 md:px-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-orange-500 md:text-4xl">
            Latest Blogs
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#c2410c] to-[#f9d632]" />
        </div>

        {/* Mobile auto-scrolling slider when more than 1 article */}
        <div className="relative mx-auto max-w-md md:hidden" {...pauseHandlers}>
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {articles.map((article) => (
                <div key={article.id} className="w-full shrink-0 p-1">
                  <BlogCard article={article} />
                </div>
              ))}
            </div>
          </div>

          {articles.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous blog"
                className="absolute -left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-orange-500 shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next blog"
                className="absolute -right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-orange-500 shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="mt-5 flex items-center justify-center gap-2">
                {articles.map((a, i) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View blog ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      i === index ? "w-6 bg-orange-500" : "w-2.5 bg-orange-200"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Desktop static grid */}
        <div
          className={`hidden gap-6 md:grid ${
            articles.length === 1
              ? "mx-auto max-w-md"
              : articles.length === 2
              ? "mx-auto max-w-4xl md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {articles.map((article) => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/blogs"
            className="inline-flex items-center justify-center rounded-md bg-orange-500 px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}

function BlogCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_6px_22px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_14px_34px_rgba(194,65,12,0.1)]">
      <Link
        href={`/blogs/${article.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-orange-50"
      >
        <Image
          src={article.featured_image_url || "/assets/world-of-acca.png"}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized={Boolean(article.featured_image_url?.startsWith("http"))}
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="line-clamp-2 text-base font-bold leading-snug text-orange-500 transition group-hover:text-orange-600 sm:text-lg">
            <Link href={`/blogs/${article.slug}`}>{article.title}</Link>
          </h3>
          {article.short_description && (
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
              {article.short_description}
            </p>
          )}
        </div>

        <Link
          href={`/blogs/${article.slug}`}
          className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3 text-xs font-medium text-gray-500 transition group-hover:text-orange-500"
        >
          <span>{formatDate(article.published_at || article.created_at)}</span>
          <ArrowRight className="h-4 w-4 text-orange-500 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
