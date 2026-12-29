import Image from "next/image";
import Link from "next/link";
import { Calendar, Search, User } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { getPublishedArticles } from "@/services/public-data";
import { formatDate } from "@/lib/utils";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Blogs & ACCA Articles | Amit Dharaniya Global Academy",
  description:
    "Read expert articles on ACCA vs CA, IFRS updates, career scope, salary trends, and exam strategies from Amit Dharaniya Global Academy.",
  path: "/blogs",
});

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const search = sp.q?.trim() || "";
  const categorySlug = sp.category?.trim() || "all";
  const page = Math.max(1, Number(sp.page) || 1);
  const pageSize = 9;

  const { articles, total, categories } = await getPublishedArticles({
    search,
    categorySlug,
    page,
    pageSize,
  });

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <PublicShell>
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 text-center md:px-10">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
            Insights & Articles
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-5xl">
            ADGA <span className="text-orange-500">Blogs</span>
          </h1>
          <p className="mt-3 text-base text-gray-700 md:text-lg">
            Guides, IFRS insights, exam preparation strategies, and global
            finance career advice from Amit Dharaniya and faculty.
          </p>

          {/* Search bar */}
          <form
            action="/blogs"
            method="GET"
            className="mx-auto mt-7 flex max-w-xl items-center gap-2"
          >
            {categorySlug !== "all" && (
              <input type="hidden" name="category" value={categorySlug} />
            )}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                name="q"
                defaultValue={search}
                placeholder="Search articles..."
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        {/* Categories */}
        {categories.length > 0 && (
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            <Link
              href={search ? `/blogs?q=${encodeURIComponent(search)}` : "/blogs"}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                categorySlug === "all"
                  ? "bg-orange-500 text-white"
                  : "border border-gray-200 bg-white text-gray-700 hover:border-orange-400 hover:text-orange-500"
              }`}
            >
              All Categories
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/blogs?category=${encodeURIComponent(cat.slug)}${
                  search ? `&q=${encodeURIComponent(search)}` : ""
                }`}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  categorySlug === cat.slug
                    ? "bg-orange-500 text-white"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-orange-400 hover:text-orange-500"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-14 text-center">
            <p className="text-lg font-semibold text-gray-800">
              No articles found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Try a different search keyword or category filter.
            </p>
            <Link
              href="/blogs"
              className="mt-4 inline-block rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white"
            >
              View all blogs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={`/blogs/${article.slug}`}
                  className="relative block h-48 w-full bg-orange-50"
                >
                  <Image
                    src={article.featured_image_url || "/assets/world-of-acca.png"}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    unoptimized={Boolean(
                      article.featured_image_url?.startsWith("http")
                    )}
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {article.category && (
                      <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-500">
                        {article.category.name}
                      </span>
                    )}
                    <h2 className="mt-2.5 line-clamp-2 text-lg font-bold text-gray-900">
                      <Link
                        href={`/blogs/${article.slug}`}
                        className="hover:text-orange-500"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                      {article.short_description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {article.author_name}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(article.published_at || article.created_at)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => {
              const p = i + 1;
              const qs = new URLSearchParams();
              if (search) qs.set("q", search);
              if (categorySlug !== "all") qs.set("category", categorySlug);
              qs.set("page", String(p));
              return (
                <Link
                  key={p}
                  href={`/blogs?${qs.toString()}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold ${
                    p === page
                      ? "bg-orange-500 text-white"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-orange-400"
                  }`}
                >
                  {p}
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </PublicShell>
  );
}
