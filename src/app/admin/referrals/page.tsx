"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import type { Referral } from "@/types/database";

const empty = {
  title: "",
  referral_code: "",
  description: "",
  referred_by: "",
  contact_email: "",
  contact_phone: "",
  notes: "",
  is_active: true,
};

export default function AdminReferralsPage() {
  const [items, setItems] = useState<Referral[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/referrals");
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
      } else {
        setFeedback({ type: "err", text: data.error || "Failed to load referrals." });
      }
    } catch {
      setFeedback({ type: "err", text: "Network error while loading referrals." });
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
        editingId ? `/api/admin/referrals/${editingId}` : "/api/admin/referrals",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Failed to save" });
        return;
      }
      setFeedback({
        type: "ok",
        text: editingId ? "Referral updated!" : "Referral created!",
      });
      setEditingId(null);
      setForm(empty);
      load();
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this referral?")) return;
    await fetch(`/api/admin/referrals/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Create Referral</h1>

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
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Referral Title *"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <input
              value={form.referral_code}
              onChange={(e) =>
                setForm({ ...form, referral_code: e.target.value })
              }
              placeholder="Referral Code (optional)"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <input
              value={form.referred_by}
              onChange={(e) => setForm({ ...form, referred_by: e.target.value })}
              placeholder="Referred By / Partner Name"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <input
              type="email"
              value={form.contact_email}
              onChange={(e) =>
                setForm({ ...form, contact_email: e.target.value })
              }
              placeholder="Contact Email"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <input
              value={form.contact_phone}
              onChange={(e) =>
                setForm({ ...form, contact_phone: e.target.value })
              }
              placeholder="Contact Phone"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <label className="flex items-center gap-2 rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm({ ...form, is_active: e.target.checked })
                }
              />
              Active
            </label>
          </div>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Referral description"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
          />
          <textarea
            rows={2}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Internal notes (optional)"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3f22d6]"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editingId ? "Update Referral" : "Save Referral"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(empty);
                }}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold">All Referrals</h2>
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">No referrals created yet.</p>
        ) : (
          <div className="responsive-table-wrapper rounded-xl border border-gray-200">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Partner</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-semibold">{r.title}</td>
                    <td className="px-4 py-3">
                      <code>{r.referral_code || "—"}</code>
                    </td>
                    <td className="px-4 py-3">{r.referred_by || "—"}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          r.is_active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {r.is_active ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td className="px-4 py-3 space-x-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(r.id);
                          setForm({
                            title: r.title,
                            referral_code: r.referral_code || "",
                            description: r.description || "",
                            referred_by: r.referred_by || "",
                            contact_email: r.contact_email || "",
                            contact_phone: r.contact_phone || "",
                            notes: r.notes || "",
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
