"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Eye, Loader2, Trash2 } from "lucide-react";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { FileUploadButton } from "@/components/admin/FileUploadButton";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { sanitizeRichText, slugify } from "@/lib/utils";
import type { Article, ArticleCategory, ArticleStatus } from "@/types/database";

export function ArticleEditorForm({
  initialArticle,
}: {
  initialArticle?: Article;
}) {
  const router = useRouter();
  const isEditing = Boolean(initialArticle?.id);

  const [categories, setCategories] = useState<ArticleCategory[]>([]);
  const [title, setTitle] = useState(initialArticle?.title || "");
  const [slug, setSlug] = useState(initialArticle?.slug || "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initialArticle?.slug));
  const [shortDescription, setShortDescription] = useState(
    initialArticle?.short_description || ""
  );
  const [seoTitle, setSeoTitle] = useState(initialArticle?.seo_title || "");
  const [focusKeyword, setFocusKeyword] = useState(
    initialArticle?.focus_keyword || ""
  );
  const [secondaryKeyword, setSecondaryKeyword] = useState(
    initialArticle?.secondary_keyword || ""
  );
  const [seoDescription, setSeoDescription] = useState(
    initialArticle?.seo_description || ""
  );
  const [contentHtml, setContentHtml] = useState(
    initialArticle?.content_html || ""
  );
  const [featuredImageUrl, setFeaturedImageUrl] = useState(
    initialArticle?.featured_image_url || ""
  );
  const [ogImageUrl, setOgImageUrl] = useState(
    initialArticle?.og_image_url || ""
  );
  const [galleryImages, setGalleryImages] = useState<string[]>(
    initialArticle?.gallery_images || []
  );
  const [categoryId, setCategoryId] = useState(
    initialArticle?.category_id || ""
  );
  const [authorName, setAuthorName] = useState(
    initialArticle?.author_name || "Amit Dharaniya"
  );
  const [status, setStatus] = useState<ArticleStatus>(
    initialArticle?.status || "published"
  );
  const [scheduledAt, setScheduledAt] = useState(
    initialArticle?.scheduled_at
      ? initialArticle.scheduled_at.slice(0, 16)
      : ""
  );
  const [previewOpen, setPreviewOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/categories?type=article")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items) setCategories(d.items);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (!slugTouched) {
      setSlug(slugify(title));
    }
  }, [title, slugTouched]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const payload = {
      title,
      slug: slugify(slug || title),
      short_description: shortDescription || seoDescription,
      seo_title: seoTitle || title,
      focus_keyword: focusKeyword,
      secondary_keyword: secondaryKeyword,
      seo_description: seoDescription || shortDescription,
      content_html: contentHtml,
      featured_image_url: featuredImageUrl || null,
      og_image_url: ogImageUrl || featuredImageUrl || null,
      gallery_images: galleryImages,
      category_id: categoryId || null,
      author_name: authorName || "Amit Dharaniya",
      status,
      scheduled_at:
        status === "scheduled" && scheduledAt
          ? new Date(scheduledAt).toISOString()
          : null,
    };

    try {
      const url = isEditing
        ? `/api/admin/articles/${initialArticle!.id}`
        : "/api/admin/articles";
      const res = await fetch(url, {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Failed to save article" });
        setSaving(false);
        return;
      }
      setMessage({
        type: "ok",
        text: isEditing
          ? "Article updated successfully!"
          : "Article created successfully!",
      });
      if (!isEditing) {
        setTimeout(() => router.push("/admin/articles"), 700);
      }
    } catch {
      setMessage({ type: "err", text: "Network error while saving article" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? "Edit Article" : "Create Article"}
          </h1>
          <p className="text-sm text-gray-500">
            Write, optimize for SEO, save drafts, schedule, or publish immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
        >
          <Eye className="h-4 w-4" />
          Preview
        </button>
      </div>

      {message && (
        <div
          className={`mb-5 rounded-xl p-3.5 text-sm font-medium ${
            message.type === "ok"
              ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
              : "bg-red-50 text-red-700 ring-1 ring-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Enter Title */}
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Title"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base font-medium outline-none focus:border-[#4f2eff] focus:ring-2 focus:ring-indigo-100"
        />

        {/* Slug & Category */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              URL Slug
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              placeholder="article-url-slug"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Author Name
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Amit Dharaniya"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
            />
          </div>
        </div>

        {/* SEO Fields mirroring screenshot */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            type="text"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            placeholder="SEO Title"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
          />
          <input
            type="text"
            value={focusKeyword}
            onChange={(e) => setFocusKeyword(e.target.value)}
            placeholder="Focus Keyword"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            type="text"
            value={secondaryKeyword}
            onChange={(e) => setSecondaryKeyword(e.target.value)}
            placeholder="Secondary Keyword"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
          />
          <input
            type="text"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="Short description / excerpt"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
          />
        </div>

        <textarea
          rows={3}
          value={seoDescription}
          onChange={(e) => setSeoDescription(e.target.value)}
          placeholder="Meta Description"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#4f2eff]"
        />

        {/* Tiptap Rich Text Editor */}
        <RichTextEditor value={contentHtml} onChange={setContentHtml} />

        {/* Featured Image & OG Image */}
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">
              Featured Image URL
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={featuredImageUrl}
                onChange={(e) => setFeaturedImageUrl(e.target.value)}
                placeholder="https://... or upload"
                className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs outline-none"
              />
              <FileUploadButton
                label="Upload"
                folder="articles"
                onUploaded={({ url }) => setFeaturedImageUrl(url)}
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">
              Open Graph Image URL (optional)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={ogImageUrl}
                onChange={(e) => setOgImageUrl(e.target.value)}
                placeholder="Defaults to featured image"
                className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs outline-none"
              />
              <FileUploadButton
                label="Upload"
                folder="articles-og"
                onUploaded={({ url }) => setOgImageUrl(url)}
              />
            </div>
          </div>
        </div>

        {/* Extra gallery images */}
        <div className="rounded-xl border border-gray-200 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-semibold text-gray-700">
              Upload extra images (saved with post)
            </label>
            <FileUploadButton
              label="Add Extra Image"
              folder="articles-gallery"
              onUploaded={({ url }) =>
                setGalleryImages((prev) => [...prev, url])
              }
            />
          </div>
          {galleryImages.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-3">
              {galleryImages.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="relative h-20 w-24 overflow-hidden rounded-lg border border-gray-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt="Gallery"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryImages((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="absolute right-1 top-1 rounded bg-red-600 p-0.5 text-white"
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Post Action Selector mirroring screenshot */}
        <div>
          <p className="mb-2 text-xs font-semibold text-gray-700">Post action</p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "published", label: "Publish now" },
                { value: "scheduled", label: "Schedule post" },
                { value: "draft", label: "Save draft" },
              ] as { value: ArticleStatus; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  status === opt.value
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {status === "scheduled" && (
            <div className="mt-3 max-w-xs">
              <label className="mb-1 block text-xs font-medium text-gray-600">
                Publish Date & Time
              </label>
              <input
                type="datetime-local"
                required
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          )}
          <p className="mt-1.5 text-xs text-gray-500">
            Publish immediately, schedule for later, or save as draft while
            creating the post.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700 disabled:opacity-70"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {isEditing
            ? "Save Changes"
            : status === "draft"
            ? "Save Draft"
            : status === "scheduled"
            ? "Schedule Article"
            : "Publish Article"}
        </button>
      </form>

      {/* Preview Dialog */}
      <AccessibleDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Article Preview"
        maxWidthClass="max-w-3xl"
      >
        <h2 className="text-2xl font-bold text-gray-900">
          {title || "Untitled Article"}
        </h2>
        {shortDescription && (
          <p className="mt-2 text-sm text-gray-600">{shortDescription}</p>
        )}
        {featuredImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={featuredImageUrl}
            alt={title}
            className="my-4 h-auto w-full rounded-xl object-cover"
          />
        )}
        <div
          className="prose-article mt-4"
          dangerouslySetInnerHTML={{
            __html: sanitizeRichText(contentHtml),
          }}
        />
      </AccessibleDialog>
    </div>
  );
}
