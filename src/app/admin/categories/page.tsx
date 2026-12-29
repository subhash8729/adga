"use client";

import { useCallback, useEffect, useState } from "react";
import { slugify } from "@/lib/utils";
import type { ArticleCategory, CourseCategory } from "@/types/database";

type CatRow = ArticleCategory | CourseCategory;

export default function AdminCategoriesPage() {
  const [tab, setTab] = useState<"article" | "course">("article");
  const [items, setItems] = useState<CatRow[]>([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [order, setOrder] = useState(0);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/categories?type=${tab}`);
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
      } else {
        setFeedback({ type: "err", text: data.error || "Failed to load categories." });
      }
    } catch {
      setFeedback({ type: "err", text: "Network error while loading categories." });
    }
  }, [tab]);

  useEffect(() => {
    load();
  }, [load]);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: tab,
        name,
        slug: slug || slugify(name),
        description,
        display_order: Number(order) || 0,
        is_active: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Could not create category" });
      return;
    }
    setName("");
    setSlug("");
    setDescription("");
    setOrder(0);
    setFeedback({ type: "ok", text: "Category added!" });
    load();
  }

  async function save(cat: CatRow) {
    const res = await fetch(`/api/admin/categories/${cat.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: tab,
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        display_order: cat.display_order,
        is_active: cat.is_active,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Update failed" });
      return;
    }
    setFeedback({ type: "ok", text: "Category updated!" });
    load();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this category?")) return;
    const res = await fetch(`/api/admin/categories/${id}?type=${tab}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Cannot delete category" });
      return;
    }
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <div className="flex gap-2">
          {(["article", "course"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                setFeedback(null);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${
                tab === t
                  ? "bg-[#4f2eff] text-white"
                  : "border border-gray-300 bg-white text-gray-700"
              }`}
            >
              {t} Categories
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl p-3.5 text-sm font-medium ${
            feedback.type === "ok"
              ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
              : "bg-red-50 text-red-700 ring-1 ring-red-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold capitalize">Add {tab} Category</h2>
        <form onSubmit={add} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category name"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="Slug (auto if blank)"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              placeholder="Order"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#4f2eff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3f22d6]"
            >
              Add Category
            </button>
          </div>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </form>

        <div className="responsive-table-wrapper mt-6 rounded-xl border border-gray-200">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
              <tr>
                <th className="px-3 py-2.5">Name</th>
                <th className="px-3 py-2.5">Slug</th>
                <th className="px-3 py-2.5">Description</th>
                <th className="px-3 py-2.5">Order</th>
                <th className="px-3 py-2.5">Active</th>
                <th className="px-3 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((cat) => (
                <tr key={cat.id}>
                  <td className="px-3 py-2">
                    <input
                      value={cat.name}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((c) =>
                            c.id === cat.id ? { ...c, name: e.target.value } : c
                          )
                        )
                      }
                      className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      value={cat.slug}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((c) =>
                            c.id === cat.id ? { ...c, slug: e.target.value } : c
                          )
                        )
                      }
                      className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      value={cat.description || ""}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((c) =>
                            c.id === cat.id
                              ? { ...c, description: e.target.value }
                              : c
                          )
                        )
                      }
                      className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="px-3 py-2 w-20">
                    <input
                      type="number"
                      value={cat.display_order}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((c) =>
                            c.id === cat.id
                              ? { ...c, display_order: Number(e.target.value) }
                              : c
                          )
                        )
                      }
                      className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={cat.is_active}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((c) =>
                            c.id === cat.id
                              ? { ...c, is_active: e.target.checked }
                              : c
                          )
                        )
                      }
                    />
                  </td>
                  <td className="px-3 py-2 space-x-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => save(cat)}
                      className="rounded bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(cat.id)}
                      className="rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
