"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Coupon } from "@/types/database";

const empty = {
  code: "",
  description: "",
  discount_type: "percentage" as "percentage" | "fixed",
  discount_value: 10,
  usage_limit: "",
  valid_from: "",
  valid_until: "",
  is_active: true,
};

export default function AdminCouponsPage() {
  const [items, setItems] = useState<Coupon[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/coupons");
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
      } else {
        setFeedback({ type: "err", text: data.error || "Failed to load coupons." });
      }
    } catch {
      setFeedback({ type: "err", text: "Network error while loading coupons." });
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
        editingId ? `/api/admin/coupons/${editingId}` : "/api/admin/coupons",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            discount_value: Number(form.discount_value) || 0,
            usage_limit: form.usage_limit ? Number(form.usage_limit) : null,
            valid_from: form.valid_from
              ? new Date(form.valid_from).toISOString()
              : null,
            valid_until: form.valid_until
              ? new Date(form.valid_until).toISOString()
              : null,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Failed to save coupon" });
        return;
      }
      setFeedback({
        type: "ok",
        text: editingId ? "Coupon updated!" : "Coupon created!",
      });
      setEditingId(null);
      setForm(empty);
      load();
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this coupon code?")) return;
    await fetch(`/api/admin/coupons/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Coupon Codes CMS</h1>
        <p className="text-xs text-gray-500">
          Promotional & informational only — not connected to any online checkout or payment flow.
        </p>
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
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <input
              required
              value={form.code}
              onChange={(e) =>
                setForm({ ...form, code: e.target.value.toUpperCase() })
              }
              placeholder="Coupon Code (e.g. ADGA10)"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm uppercase"
            />
            <select
              value={form.discount_type}
              onChange={(e) =>
                setForm({
                  ...form,
                  discount_type: e.target.value as "percentage" | "fixed",
                })
              }
              className="rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount (₹)</option>
            </select>
            <input
              type="number"
              min="0"
              value={form.discount_value}
              onChange={(e) =>
                setForm({ ...form, discount_value: Number(e.target.value) })
              }
              placeholder="Discount Value"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <input
              type="number"
              min="0"
              value={form.usage_limit}
              onChange={(e) =>
                setForm({ ...form, usage_limit: e.target.value })
              }
              placeholder="Usage Limit (optional)"
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="date"
              value={form.valid_from}
              onChange={(e) => setForm({ ...form, valid_from: e.target.value })}
              className="rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
            />
            <input
              type="date"
              value={form.valid_until}
              onChange={(e) => setForm({ ...form, valid_until: e.target.value })}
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
            placeholder="Promotional description"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3f22d6]"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {editingId ? "Update Coupon" : "Create Coupon"}
          </button>
        </form>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold">All Coupons</h2>
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">No coupon codes added yet.</p>
        ) : (
          <div className="responsive-table-wrapper rounded-xl border border-gray-200">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Validity</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3 font-bold">{c.code}</td>
                    <td className="px-4 py-3">
                      {c.discount_type === "percentage"
                        ? `${c.discount_value}%`
                        : `₹${c.discount_value}`}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {formatDate(c.valid_from)} → {formatDate(c.valid_until)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          c.is_active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {c.is_active ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td className="px-4 py-3 space-x-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(c.id);
                          setForm({
                            code: c.code,
                            description: c.description || "",
                            discount_type: c.discount_type,
                            discount_value: c.discount_value,
                            usage_limit: c.usage_limit ? String(c.usage_limit) : "",
                            valid_from: c.valid_from ? c.valid_from.slice(0, 10) : "",
                            valid_until: c.valid_until ? c.valid_until.slice(0, 10) : "",
                            is_active: c.is_active,
                          });
                        }}
                        className="rounded bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(c.id)}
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
