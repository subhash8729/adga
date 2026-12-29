"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Eye, FileDown, Search, Trash2 } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { csvEscape, formatDateTime } from "@/lib/utils";
import { TableSkeleton } from "@/components/ui/Skeleton";
import type { FormSubmission } from "@/types/database";

const FORM_TYPES = [
  "all",
  "Newsletter Subscribe",
  "Book Demo",
  "Book Appointment",
  "Contact Enquiry",
  "Course Enquiry",
  "Consultation",
];

export default function AdminSubmissionsPage() {
  const [items, setItems] = useState<FormSubmission[]>([]);
  const [total, setTotal] = useState(0);
  const [formType, setFormType] = useState("all");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sort, setSort] = useState<"desc" | "asc">("desc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<FormSubmission | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const qs = new URLSearchParams();
      if (formType !== "all") qs.set("form_type", formType);
      if (search.trim()) qs.set("q", search.trim());
      if (fromDate) qs.set("from", fromDate);
      if (toDate) qs.set("to", toDate);
      qs.set("sort", sort);
      const res = await fetch(`/api/admin/submissions?${qs.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
        setTotal(data.total ?? 0);
      } else {
        setError(data.error || "Failed to load form submissions.");
      }
    } catch {
      setError("Network error while loading form submissions.");
    } finally {
      setLoading(false);
    }
  }, [formType, search, fromDate, toDate, sort]);

  useEffect(() => {
    load();
  }, [load]);

  function exportCsv() {
    const headers = [
      "Form",
      "Name",
      "Email",
      "Phone",
      "Course",
      "Location",
      "Source",
      "Status",
      "Submitted At",
      "Message",
    ];
    const rows = items.map((s) =>
      [
        s.form_type,
        s.name || "",
        s.email || "",
        s.phone || "",
        s.course || "",
        s.location || "",
        s.source,
        s.status,
        formatDateTime(s.created_at),
        s.message || "",
      ]
        .map(csvEscape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `adga-form-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportPdf() {
    const doc = new jsPDF({ orientation: "landscape" });
    doc.setFontSize(14);
    doc.text("Amit Dharaniya Global Academy — Form Submissions", 14, 15);
    doc.setFontSize(9);
    doc.text(`Total Leads: ${total}  |  Exported: ${new Date().toLocaleString()}`, 14, 22);

    autoTable(doc, {
      startY: 28,
      head: [["Form", "Name", "Email", "Phone", "Source", "Submitted At"]],
      body: items.map((s) => [
        s.form_type,
        s.name || "—",
        s.email || "—",
        s.phone || "—",
        s.source,
        formatDateTime(s.created_at),
      ]),
      styles: { fontSize: 8 },
      headStyles: { fillColor: [194, 65, 12] },
    });

    doc.save(`adga-form-submissions-${new Date().toISOString().slice(0, 10)}.pdf`);
  }

  async function updateStatus(id: string, status: FormSubmission["status"]) {
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setSelected((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
      load();
    }
  }

  async function deleteSubmission(id: string) {
    if (!window.confirm("Delete this submission permanently?")) return;
    await fetch(`/api/admin/submissions/${id}`, { method: "DELETE" });
    setSelected(null);
    load();
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 md:p-8">
      {/* Header matching screenshot */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Form Submissions</h1>
          <p className="mt-0.5 text-sm font-semibold text-orange-500">
            Form Leads: {total}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={exportPdf}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <FileDown className="h-3.5 w-3.5" />
            Export PDF
          </button>
          <select
            value={formType}
            onChange={(e) => setFormType(e.target.value)}
            aria-label="Filter by form type"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700"
          >
            {FORM_TYPES.map((t) => (
              <option key={t} value={t}>
                {t === "all" ? "All Forms" : t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone..."
            className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          aria-label="From date"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          aria-label="To date"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "desc" | "asc")}
          aria-label="Sort by date"
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {error && (
        <div className="mt-4 rounded-xl bg-red-50 p-3.5 text-sm font-medium text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}

      {/* Table matching screenshot columns */}
      {loading ? (
        <div className="mt-6">
          <TableSkeleton rows={7} />
        </div>
      ) : items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500">
          No submissions match the selected filters.
        </div>
      ) : (
        <div className="responsive-table-wrapper mt-6 rounded-xl border border-gray-200">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3">Form</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Submitted At</th>
                <th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold text-gray-900">
                    {s.form_type}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{s.name || "—"}</td>
                  <td className="px-4 py-3 text-gray-700">{s.email || "—"}</td>
                  <td className="px-4 py-3 text-gray-700">{s.phone || "—"}</td>
                  <td className="px-4 py-3">
                    <code className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-700">
                      {s.source}
                    </code>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-500">
                    {formatDateTime(s.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setSelected(s)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Submission Detail Dialog */}
      <AccessibleDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.form_type} Details` : "Submission Details"}
        maxWidthClass="max-w-lg"
      >
        {selected && (
          <div className="space-y-4 text-sm">
            <dl className="divide-y divide-gray-100 rounded-xl border border-gray-200">
              {[
                ["Form Type", selected.form_type],
                ["Source", selected.source],
                ["Name", selected.name || "—"],
                ["Email", selected.email || "—"],
                ["Phone", selected.phone || "—"],
                ["Course", selected.course || "—"],
                ["Location", selected.location || "—"],
                ["Message", selected.message || "—"],
                ["Submitted At", formatDateTime(selected.created_at)],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-3 px-4 py-2.5">
                  <dt className="font-semibold text-gray-600">{k}</dt>
                  <dd className="col-span-2 break-words text-gray-900">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-600">Status:</span>
                <select
                  value={selected.status}
                  onChange={(e) =>
                    updateStatus(
                      selected.id,
                      e.target.value as FormSubmission["status"]
                    )
                  }
                  className="rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                  <option value="spam">Spam</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => deleteSubmission(selected.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        )}
      </AccessibleDialog>
    </div>
  );
}
