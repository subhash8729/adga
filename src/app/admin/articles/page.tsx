"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  FilePlus2,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { TableSkeleton } from "@/components/ui/Skeleton";
import type { Article } from "@/types/database";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "draft", label: "Drafts" },
  { key: "scheduled", label: "Scheduled" },
  { key: "published", label: "Published" },
];

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadArticles = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const qs = new URLSearchParams();
      if (statusFilter !== "all") qs.set("status", statusFilter);
      if (search.trim()) qs.set("q", search.trim());
      const res = await fetch(`/api/admin/articles?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to load articles");
        return;
      }
      setArticles(data.items ?? []);
    } catch {
      setError("Network error while loading articles");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  async function togglePublish(article: Article) {
    const nextStatus = article.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/admin/articles/${article.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) loadArticles();
  }

  async function deleteArticle(id: string, title: string) {
    if (!window.confirm(`Delete article "${title}"?`)) return;
    const res = await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    if (res.ok) loadArticles();
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Articles</h1>
          <p className="text-sm text-gray-500">
            Manage drafts, scheduled posts, and published blogs.
          </p>
        </div>
        <Link
          href="/admin/articles/create"
          className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3f22d6]"
        >
          <FilePlus2 className="h-4 w-4" />
          Create Article
        </Link>
      </div>

      {/* Filter pills matching screenshot */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setStatusFilter(f.key)}
              className={`rounded-lg border px-4 py-1.5 text-sm font-medium transition ${
                statusFilter === f.key
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#4f2eff]"
          />
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-6">
          <TableSkeleton rows={6} />
        </div>
      ) : articles.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500">
          No articles found. Create your first article to get started.
        </div>
      ) : (
        <div className="responsive-table-wrapper mt-6 rounded-xl border border-gray-200">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {articles.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold text-gray-900">
                    {a.title}
                    <p className="text-xs font-normal text-gray-400">
                      /{a.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {a.category?.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{a.author_name}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        a.status === "published"
                          ? "bg-emerald-100 text-emerald-700"
                          : a.status === "scheduled"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">
                    {formatDate(a.updated_at)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Link
                        href={`/blogs/${a.slug}`}
                        target="_blank"
                        className="rounded border border-gray-300 p-1.5 text-gray-600 hover:bg-gray-100"
                        title="View live"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/admin/articles/${a.id}`}
                        className="rounded bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        <Pencil className="inline h-3 w-3" /> Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => togglePublish(a)}
                        className="rounded border border-gray-300 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                      >
                        {a.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteArticle(a.id, a.title)}
                        className="rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white hover:bg-red-700"
                        title="Delete"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
