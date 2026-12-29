"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { FileUploadButton } from "@/components/admin/FileUploadButton";
import { COURSE_ICON_OPTIONS, CourseIcon } from "@/components/courses/CourseIcon";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { slugify } from "@/lib/utils";
import type { Course, CourseBatch, CourseCategory } from "@/types/database";

const emptyCourse = {
  name: "",
  slug: "",
  category_id: "",
  course_type: "ACCA",
  route_prefix: "/courses",
  display_order: 0,
  is_active: true,
  badge_color: "#c2410c",
  tagline: "",
  short_description: "",
  full_description: "",
  image_url: "",
  logo_url: "",
  icon_name: "star",
  cta_text: "Apply Now",
  enquiry_button_text: "Enquire Now",
  seo_title: "",
  seo_description: "",
  duration: "",
  learning_mode: "",
  batch_start_text: "",
  study_cycle: "",
  knowledge_cycle: "",
  fee_summary: "",
  benefits: "",
  features: "",
  delivery_modes: "",
  syllabus: "",
  eligibility: "",
  placement_info: "",
  faqs: "",
  popup_enabled: false,
  popup_title: "",
  popup_subtitle: "",
  popup_cta_text: "Enrol Now",
};

export default function AdminCoursesPage() {
  const [categories, setCategories] = useState<CourseCategory[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [batches, setBatches] = useState<CourseBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Category form
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catOrder, setCatOrder] = useState(0);
  const [catDesc, setCatDesc] = useState("");

  // Course form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyCourse);
  const [saving, setSaving] = useState(false);

  // Batch quick-add
  const [batchForm, setBatchForm] = useState({
    course_id: "",
    batch_name: "",
    location: "Dehradun",
    learning_mode: "Hybrid" as "Online" | "Offline" | "Hybrid",
    start_date: "",
    timing: "",
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, coRes, bRes] = await Promise.all([
        fetch("/api/admin/categories?type=course"),
        fetch("/api/admin/courses"),
        fetch("/api/admin/batches"),
      ]);
      const [cData, coData, bData] = await Promise.all([
        cRes.json(),
        coRes.json(),
        bRes.json(),
      ]);
      const firstErr =
        (!cRes.ok && cData.error) ||
        (!coRes.ok && coData.error) ||
        (!bRes.ok && bData.error);
      if (firstErr) {
        setFeedback({ type: "err", text: firstErr });
      }
      setCategories(cData.items ?? []);
      setCourses(coData.items ?? []);
      setBatches(bData.items ?? []);
    } catch {
      setFeedback({ type: "err", text: "Failed to load Course CMS data." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "course",
        name: catName,
        slug: catSlug || slugify(catName),
        display_order: catOrder,
        description: catDesc,
        is_active: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Could not create category" });
      return;
    }
    setCatName("");
    setCatSlug("");
    setCatOrder(0);
    setCatDesc("");
    setFeedback({ type: "ok", text: "Category created!" });
    loadAll();
  }

  async function saveCategoryRow(cat: CourseCategory) {
    const res = await fetch(`/api/admin/categories/${cat.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "course",
        name: cat.name,
        slug: cat.slug,
        display_order: cat.display_order,
        is_active: cat.is_active,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Update failed" });
      return;
    }
    setFeedback({ type: "ok", text: "Category saved." });
    loadAll();
  }

  async function deleteCategory(id: string) {
    if (!window.confirm("Delete this course category?")) return;
    const res = await fetch(`/api/admin/categories/${id}?type=course`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Delete failed" });
      return;
    }
    loadAll();
  }

  function startEdit(course: Course) {
    setEditingId(course.id);
    setForm({
      name: course.name,
      slug: course.slug,
      category_id: course.category_id || "",
      course_type: course.course_type,
      route_prefix: course.route_prefix || "/courses",
      display_order: course.display_order,
      is_active: course.is_active,
      badge_color: course.badge_color || "#c2410c",
      tagline: course.tagline || "",
      short_description: course.short_description || "",
      full_description: course.full_description || "",
      image_url: course.image_url || "",
      logo_url: course.logo_url || "",
      icon_name: course.icon_name || "star",
      cta_text: course.cta_text || "Apply Now",
      enquiry_button_text: course.enquiry_button_text || "Enquire Now",
      seo_title: course.seo_title || "",
      seo_description: course.seo_description || "",
      duration: course.duration || "",
      learning_mode: course.learning_mode || "",
      batch_start_text: course.batch_start_text || "",
      study_cycle: course.study_cycle || "",
      knowledge_cycle: course.knowledge_cycle || "",
      fee_summary: course.fee_summary || "",
      benefits: (course.benefits || []).join("\n"),
      features: (course.features || []).join("\n"),
      delivery_modes: (course.delivery_modes || []).join("\n"),
      syllabus: (course.syllabus || []).join("\n"),
      eligibility: course.eligibility || "",
      placement_info: course.placement_info || "",
      faqs: (course.faqs || []).map((f) => `${f.question} | ${f.answer}`).join("\n"),
      popup_enabled: course.popup_enabled,
      popup_title: course.popup_title || "",
      popup_subtitle: course.popup_subtitle || "",
      popup_cta_text: course.popup_cta_text || "Enrol Now",
    });
    window.scrollTo({ top: 320, behavior: "smooth" });
  }

  async function saveCourse(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const lines = (s: string) =>
      s
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

    const parsedFaqs = lines(form.faqs).map((line) => {
      const [q, ...rest] = line.split("|");
      return { question: (q || "").trim(), answer: rest.join("|").trim() };
    }).filter((f) => f.question && f.answer);

    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      category_id: form.category_id || null,
      course_type: form.course_type,
      route_prefix: form.route_prefix,
      display_order: Number(form.display_order) || 0,
      is_active: form.is_active,
      badge_color: form.badge_color || "#c2410c",
      tagline: form.tagline,
      short_description: form.short_description,
      full_description: form.full_description,
      image_url: form.image_url || null,
      logo_url: form.logo_url || null,
      icon_name: form.icon_name || "star",
      cta_text: form.cta_text || "Apply Now",
      enquiry_button_text: form.enquiry_button_text || "Enquire Now",
      seo_title: form.seo_title || form.name,
      seo_description: form.seo_description || form.short_description,
      duration: form.duration,
      learning_mode: form.learning_mode,
      batch_start_text: form.batch_start_text,
      study_cycle: form.study_cycle,
      knowledge_cycle: form.knowledge_cycle,
      fee_summary: form.fee_summary,
      benefits: lines(form.benefits),
      features: lines(form.features),
      delivery_modes: lines(form.delivery_modes),
      syllabus: lines(form.syllabus),
      eligibility: form.eligibility,
      placement_info: form.placement_info,
      faqs: parsedFaqs,
      popup_enabled: form.popup_enabled,
      popup_title: form.popup_title,
      popup_subtitle: form.popup_subtitle,
      popup_cta_text: form.popup_cta_text,
    };

    try {
      const res = await fetch(
        editingId ? `/api/admin/courses/${editingId}` : "/api/admin/courses",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Failed to save course" });
        return;
      }
      setFeedback({
        type: "ok",
        text: editingId ? "Course updated!" : "Course created!",
      });
      setEditingId(null);
      setForm(emptyCourse);
      loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function deleteCourse(id: string, name: string) {
    if (!window.confirm(`Delete course "${name}"?`)) return;
    const res = await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
    if (res.ok) loadAll();
  }

  async function addBatch(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/batches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(batchForm),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Could not add batch" });
      return;
    }
    setBatchForm({
      course_id: batchForm.course_id,
      batch_name: "",
      location: "Dehradun",
      learning_mode: "Hybrid",
      start_date: "",
      timing: "",
    });
    setFeedback({ type: "ok", text: "Batch added!" });
    loadAll();
  }

  async function deleteBatch(id: string) {
    await fetch(`/api/admin/batches?id=${id}`, { method: "DELETE" });
    loadAll();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Course CMS</h1>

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

      {/* Create Category (matching screenshot) */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold text-gray-900">Create Category</h2>
        <form onSubmit={addCategory} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Category name"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={catSlug}
              onChange={(e) => setCatSlug(e.target.value)}
              placeholder="Category slug"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={catOrder}
              onChange={(e) => setCatOrder(Number(e.target.value))}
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
            type="text"
            value={catDesc}
            onChange={(e) => setCatDesc(e.target.value)}
            placeholder="Description (optional)"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </form>

        <div className="responsive-table-wrapper mt-5 rounded-xl border border-gray-200">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
              <tr>
                <th className="px-3 py-2.5">Name</th>
                <th className="px-3 py-2.5">Slug</th>
                <th className="px-3 py-2.5">Order</th>
                <th className="px-3 py-2.5">Active</th>
                <th className="px-3 py-2.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td className="px-3 py-2">
                    <input
                      value={cat.name}
                      onChange={(e) =>
                        setCategories((prev) =>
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
                        setCategories((prev) =>
                          prev.map((c) =>
                            c.id === cat.id ? { ...c, slug: e.target.value } : c
                          )
                        )
                      }
                      className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="px-3 py-2 w-24">
                    <input
                      type="number"
                      value={cat.display_order}
                      onChange={(e) =>
                        setCategories((prev) =>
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
                        setCategories((prev) =>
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
                      onClick={() => saveCategoryRow(cat)}
                      className="rounded bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCategory(cat.id)}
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

      {/* Create / Edit Course (matching screenshot — enquiry only, NO payments) */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            {editingId ? "Edit Course" : "Create Course"}
          </h2>
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(emptyCourse);
            }}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            Reset Form
          </button>
        </div>

        <form onSubmit={saveCourse} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Course name"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="Course slug (auto if empty)"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <select
              value={form.category_id}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <input
              type="text"
              value={form.course_type}
              onChange={(e) => setForm({ ...form, course_type: e.target.value })}
              placeholder="Course Type (ACCA / CA)"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              placeholder="Duration (e.g. 3 Months/Paper)"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.learning_mode}
              onChange={(e) =>
                setForm({ ...form, learning_mode: e.target.value })
              }
              placeholder="Mode (Online / Hybrid / Offline)"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm({ ...form, is_active: e.target.checked })
                }
              />
              Active / Published
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="Card tagline"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.short_description}
              onChange={(e) =>
                setForm({ ...form, short_description: e.target.value })
              }
              placeholder="Card short description"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.badge_color}
              onChange={(e) => setForm({ ...form, badge_color: e.target.value })}
              placeholder="Badge color (#c2410c)"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              type="text"
              value={form.seo_title}
              onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
              placeholder="SEO title"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.seo_description}
              onChange={(e) =>
                setForm({ ...form, seo_description: e.target.value })
              }
              placeholder="SEO description"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-xl border border-orange-100 bg-orange-50/40 p-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-800">
                Course Card Logo / Icon
              </label>
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm">
                  <CourseIcon
                    logoUrl={form.logo_url || null}
                    iconName={form.icon_name}
                    slug={form.slug}
                    color={form.badge_color}
                    alt="Course logo preview"
                    size={36}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <select
                    value={form.icon_name}
                    onChange={(e) =>
                      setForm({ ...form, icon_name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium"
                  >
                    {COURSE_ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={form.logo_url}
                      onChange={(e) =>
                        setForm({ ...form, logo_url: e.target.value })
                      }
                      placeholder="Custom logo URL (overrides preset icon)"
                      className="flex-1 rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <FileUploadButton
                      label="Upload Logo"
                      folder="course-logos"
                      onUploaded={({ url }) =>
                        setForm((f) => ({ ...f, logo_url: url }))
                      }
                    />
                    {form.logo_url && (
                      <button
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, logo_url: "" }))}
                        className="text-[11px] font-semibold text-red-600 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-800">
                Course Banner Image
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={form.image_url}
                  onChange={(e) =>
                    setForm({ ...form, image_url: e.target.value })
                  }
                  placeholder="Course image URL or upload"
                  className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs"
                />
                <FileUploadButton
                  label="Upload Image"
                  folder="courses"
                  onUploaded={({ url }) =>
                    setForm((f) => ({ ...f, image_url: url }))
                  }
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-gray-200 p-4">
            <h3 className="text-sm font-bold text-gray-800">
              Course Details (Enquiry Only — No Payments)
            </h3>
            <textarea
              rows={3}
              value={form.full_description}
              onChange={(e) =>
                setForm({ ...form, full_description: e.target.value })
              }
              placeholder="Full course description"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <textarea
                rows={3}
                value={form.benefits}
                onChange={(e) => setForm({ ...form, benefits: e.target.value })}
                placeholder="Benefits (one per line)"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={form.features}
                onChange={(e) => setForm({ ...form, features: e.target.value })}
                placeholder="Features (one per line)"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={form.delivery_modes}
                onChange={(e) =>
                  setForm({ ...form, delivery_modes: e.target.value })
                }
                placeholder="Delivery modes (one per line)"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={form.syllabus}
                onChange={(e) => setForm({ ...form, syllabus: e.target.value })}
                placeholder="Syllabus / subjects (one per line)"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={form.batch_start_text}
                onChange={(e) =>
                  setForm({ ...form, batch_start_text: e.target.value })
                }
                placeholder="Batch start info"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={form.study_cycle}
                onChange={(e) =>
                  setForm({ ...form, study_cycle: e.target.value })
                }
                placeholder="Study / admission cycle"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={form.fee_summary}
                onChange={(e) =>
                  setForm({ ...form, fee_summary: e.target.value })
                }
                placeholder="Fee summary note (informational only)"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={form.cta_text}
                onChange={(e) => setForm({ ...form, cta_text: e.target.value })}
                placeholder="CTA button label (e.g. Apply Now)"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={form.eligibility}
                onChange={(e) =>
                  setForm({ ...form, eligibility: e.target.value })
                }
                placeholder="Eligibility"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={form.placement_info}
                onChange={(e) =>
                  setForm({ ...form, placement_info: e.target.value })
                }
                placeholder="Placement support info"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <textarea
              rows={3}
              value={form.faqs}
              onChange={(e) => setForm({ ...form, faqs: e.target.value })}
              placeholder="FAQs (one per line): Question | Answer"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3f22d6] disabled:opacity-70"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {editingId ? "Update Course" : "Create Course"}
          </button>
        </form>
      </section>

      {/* Batches Manager */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold text-gray-900">
          Course Batches & Timings
        </h2>
        <form onSubmit={addBatch} className="grid grid-cols-1 gap-3 md:grid-cols-6">
          <select
            required
            value={batchForm.course_id}
            onChange={(e) =>
              setBatchForm({ ...batchForm, course_id: e.target.value })
            }
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            required
            value={batchForm.batch_name}
            onChange={(e) =>
              setBatchForm({ ...batchForm, batch_name: e.target.value })
            }
            placeholder="Batch name"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <select
            value={batchForm.learning_mode}
            onChange={(e) =>
              setBatchForm({
                ...batchForm,
                learning_mode: e.target.value as "Online" | "Offline" | "Hybrid",
              })
            }
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>
          <input
            type="date"
            value={batchForm.start_date}
            onChange={(e) =>
              setBatchForm({ ...batchForm, start_date: e.target.value })
            }
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            value={batchForm.timing}
            onChange={(e) =>
              setBatchForm({ ...batchForm, timing: e.target.value })
            }
            placeholder="Timing (e.g. 5–7 PM)"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" /> Add Batch
          </button>
        </form>
        {batches.length > 0 && (
          <div className="mt-4 space-y-2">
            {batches.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm"
              >
                <span>
                  <strong>{b.batch_name}</strong> — {b.learning_mode} •{" "}
                  {b.start_date || "TBA"} • {b.timing || "TBA"}
                </span>
                <button
                  type="button"
                  onClick={() => deleteBatch(b.id)}
                  className="text-red-600 hover:underline text-xs font-semibold"
                >
                  <Trash2 className="inline h-3.5 w-3.5" /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* All Courses Table */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h2 className="mb-4 text-lg font-bold text-gray-900">All Courses</h2>
        {loading ? (
          <TableSkeleton rows={5} />
        ) : (
          <div className="responsive-table-wrapper rounded-xl border border-gray-200">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {courses.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      <div className="flex items-center gap-2.5">
                        <CourseIcon
                          logoUrl={c.logo_url}
                          iconName={c.icon_name}
                          slug={c.slug}
                          color={c.badge_color}
                          alt={c.name}
                          size={22}
                        />
                        <span>{c.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{c.slug}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {c.category?.name || "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{c.course_type}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          c.is_active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {c.is_active ? "Active" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3 space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => startEdit(c)}
                        className="rounded bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCourse(c.id, c.name)}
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
