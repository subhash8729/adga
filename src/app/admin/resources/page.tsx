"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { FileUploadButton } from "@/components/admin/FileUploadButton";
import { formatBytes, slugify } from "@/lib/utils";
import type { ResourceItem } from "@/types/database";

const empty = {
  title: "",
  slug: "",
  category: "Study Guides",
  description: "",
  file_url: "",
  file_name: "",
  file_size_bytes: 0,
  mime_type: "",
  display_order: 0,
  is_active: true,
};

export default function AdminResourcesPage() {
  const [items, setItems] = useState<ResourceItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/resources");
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
      } else {
        setFeedback({ type: "err", text: data.error || "Failed to load resources." });
      }
    } catch {
      setFeedback({ type: "err", text: "Network error while loading resources." });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch(
        editingId ? `/api/admin/resources/${editingId}` : "/api/admin/resources",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            slug: form.slug || slugify(form.title),
            display_order: Number(form.display_order) || 0,
            file_size_bytes: form.file_size_bytes || null,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Failed to save resource" });
        return;
      }
      setFeedback({
        type: "ok",
        text: editingId ? "Resource updated!" : "Resource added!",
      });
      setEditingId(null);
      setForm(empty);
      load();
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this downloadable resource?")) return;
    await fetch(`/api/admin/resources/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Resources CMS</h1>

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
        <h2 className="mb-4 text-lg font-bold">
          {editingId ? "Edit Resource" : "Upload New Resource"}
        </h2>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Resource Title *"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm"
            >
              <option value="Study Guides">Study Guides</option>
              <option value="Course Schedules">Course Schedules</option>
              <option value="Placement Brochures">Placement Brochures</option>
              <option value="Exam Resources">Exam Resources</option>
            </select>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) =>
                setForm({ ...form, display_order: Number(e.target.value) })
              }
              placeholder="Order"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
          </div>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short description"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
          />
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
            <input
              required
              value={form.file_url}
              onChange={(e) => setForm({ ...form, file_url: e.target.value })}
              placeholder="File URL (or upload PDF/DOC/XLS/ZIP)"
              className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            />
            <FileUploadButton
              label="Upload File"
              bucket="resources"
              folder="downloads"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.png,.jpg,.jpeg"
              onUploaded={({ url, file_name, size_bytes, mime_type }) =>
                setForm((f) => ({
                  ...f,
                  file_url: url,
                  file_name,
                  file_size_bytes: size_bytes,
                  mime_type,
                }))
              }
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3f22d6]"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {editingId ? "Update Resource" : "Save Resource"}
          </button>
        </form>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold">Uploaded Resources</h2>
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">No downloadable resources yet.</p>
        ) : (
          <div className="space-y-3">
            {items.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 p-4"
              >
                <div>
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-500">
                    {r.category}
                  </span>
                  <h3 className="mt-1 font-bold text-gray-900">{r.title}</h3>
                  <p className="text-xs text-gray-500">
                    {r.file_name || r.file_url} • {formatBytes(r.file_size_bytes)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={r.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-gray-300 px-3 py-1 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" /> Open
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(r.id);
                      setForm({
                        title: r.title,
                        slug: r.slug,
                        category: r.category,
                        description: r.description || "",
                        file_url: r.file_url,
                        file_name: r.file_name || "",
                        file_size_bytes: r.file_size_bytes || 0,
                        mime_type: r.mime_type || "",
                        display_order: r.display_order,
                        is_active: r.is_active,
                      });
                    }}
                    className="rounded bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(r.id)}
                    className="rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
