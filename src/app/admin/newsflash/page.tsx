"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { NewsflashTicker } from "@/components/home/NewsflashTicker";
import { formatDateTime } from "@/lib/utils";
import type { NewsflashItem } from "@/types/database";

const emptyForm = {
  message: "",
  link_url: "",
  cta_label: "Learn more",
  category: "Announcement",
  priority: 0,
  is_active: true,
  start_date: "",
  expiry_date: "",
};

export default function AdminNewsflashPage() {
  const [items, setItems] = useState<NewsflashItem[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/newsflash");
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
      } else {
        setFeedback({ type: "err", text: data.error || "Failed to load newsflash items." });
      }
    } catch {
      setFeedback({ type: "err", text: "Network error while loading newsflash items." });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch(
        editingId ? `/api/admin/newsflash/${editingId}` : "/api/admin/newsflash",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            priority: Number(form.priority) || 0,
            start_date: form.start_date
              ? new Date(form.start_date).toISOString()
              : null,
            expiry_date: form.expiry_date
              ? new Date(form.expiry_date).toISOString()
              : null,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Failed to save" });
        return;
      }
      setFeedback({
        type: "ok",
        text: editingId ? "Newsflash updated!" : "Newsflash item created!",
      });
      setEditingId(null);
      setForm(emptyForm);
      load();
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: NewsflashItem) {
    setEditingId(item.id);
    setForm({
      message: item.message,
      link_url: item.link_url || "",
      cta_label: item.cta_label || "Learn more",
      category: item.category || "Announcement",
      priority: item.priority,
      is_active: item.is_active,
      start_date: item.start_date ? item.start_date.slice(0, 16) : "",
      expiry_date: item.expiry_date ? item.expiry_date.slice(0, 16) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this newsflash announcement?")) return;
    await fetch(`/api/admin/newsflash/${id}`, { method: "DELETE" });
    load();
  }

  const activeItems = items.filter((i) => i.is_active);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Newsflash CMS</h1>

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

      {/* Create Newsflash Card (matching screenshot) */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="text-lg font-bold text-gray-900">
          {editingId ? "Edit Newsflash Item" : "Create Newsflash Item"}
        </h2>
        <p className="mt-0.5 text-xs text-gray-500">
          Manage scrolling announcements displayed on the homepage ticker.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Message *
            </label>
            <textarea
              required
              rows={2}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Admissions open for new ACCA batch..."
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Link URL (optional)
              </label>
              <input
                type="text"
                value={form.link_url}
                onChange={(e) => setForm({ ...form, link_url: e.target.value })}
                placeholder="/courses/gems or https://..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Display Order / Priority
              </label>
              <input
                type="number"
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Category Label
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Admissions"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Active / Inactive Toggle Bar mirroring screenshot */}
          <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-gray-200">
            <button
              type="button"
              onClick={() => setForm({ ...form, is_active: true })}
              className={`py-2 text-sm font-semibold transition ${
                form.is_active
                  ? "bg-orange-500 text-white"
                  : "bg-gray-50 text-gray-600"
              }`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, is_active: false })}
              className={`py-2 text-sm font-semibold transition ${
                !form.is_active
                  ? "bg-slate-700 text-white"
                  : "bg-gray-50 text-gray-600"
              }`}
            >
              Inactive
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Start Date (optional)
              </label>
              <input
                type="datetime-local"
                value={form.start_date}
                onChange={(e) =>
                  setForm({ ...form, start_date: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Expiry Date (optional)
              </label>
              <input
                type="datetime-local"
                value={form.expiry_date}
                onChange={(e) =>
                  setForm({ ...form, expiry_date: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-70"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editingId ? "Update Newsflash" : "Save Newsflash"}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700"
            >
              Reset
            </button>
          </div>
        </form>
      </section>

      {/* Homepage Preview (dark banner matching screenshot) */}
      <section className="rounded-2xl bg-[#0f172a] p-5 text-white shadow-sm">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
          Homepage Preview ({activeItems.length} active announcements)
        </p>
        {activeItems.length > 0 ? (
          <NewsflashTicker items={activeItems} darkPreview />
        ) : (
          <p className="text-sm text-slate-400">
            No active announcements to display.
          </p>
        )}
      </section>

      {/* Existing Newsflash Items */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold text-gray-900">
          Existing Newsflash Items
        </h2>
        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-sm text-gray-500">No announcements created yet.</p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-gray-200 p-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase">
                    <span
                      className={`rounded-full px-2.5 py-0.5 ${
                        item.is_active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {item.is_active ? "Active" : "Inactive"}
                    </span>
                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-orange-500">
                      Order {item.priority}
                    </span>
                    {item.category && (
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700">
                        {item.category}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.message}
                  </p>
                  {item.link_url && (
                    <p className="text-xs text-gray-500">Link: {item.link_url}</p>
                  )}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="rounded border border-gray-300 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-400">
                  Updated {formatDateTime(item.updated_at)}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
