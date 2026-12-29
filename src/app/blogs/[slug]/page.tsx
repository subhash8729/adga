import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import {
  getArticleBySlug,
  getPublishedArticles,
} from "@/services/public-data";
import { formatDate, sanitizeRichText } from "@/lib/utils";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: article.seo_title || article.title,
    description:
      article.seo_description ||
      article.short_description ||
      `Read ${article.title} on ${SITE_NAME}.`,
    path: `/blogs/${article.slug}`,
    ogImage:
      article.og_image_url ||
      article.featured_image_url ||
      "/assets/world-of-acca.png",
    type: "article",
    publishedTime: article.published_at || article.created_at,
    modifiedTime: article.updated_at,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const { articles: recent } = await getPublishedArticles({ pageSize: 4 });
  const related = recent.filter((a) => a.slug !== article.slug).slice(0, 3);
  const safeHtml = sanitizeRichText(article.content_html);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seo_description || article.short_description,
    image: article.featured_image_url
      ? article.featured_image_url.startsWith("http")
        ? article.featured_image_url
        : `${SITE_URL}${article.featured_image_url}`
      : `${SITE_URL}/assets/world-of-acca.png`,
    author: {
      "@type": "Person",
      name: article.author_name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo.png`,
      },
    },
    datePublished: article.published_at || article.created_at,
    dateModified: article.updated_at,
    mainEntityOfPage: `${SITE_URL}/blogs/${article.slug}`,
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: article.title, path: `/blogs/${article.slug}` },
  ]);

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <article className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <Link
          href="/blogs"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-orange-500 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blogs
        </Link>

        {article.category && (
          <span className="mb-3 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-500">
            {article.category.name}
          </span>
        )}

        <h1 className="text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
          {article.title}
        </h1>

        {article.short_description && (
          <p className="mt-3 text-lg text-gray-600">
            {article.short_description}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-gray-200 pb-5 text-sm text-gray-500">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-orange-500" />
            <strong className="text-gray-800">{article.author_name}</strong>
            {article.author_role ? ` • ${article.author_role}` : ""}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-orange-500" />
            {formatDate(article.published_at || article.created_at)}
          </span>
        </div>

        {article.featured_image_url && (
          <div className="my-8 overflow-hidden rounded-2xl bg-gray-50 shadow-md">
            <Image
              src={article.featured_image_url}
              alt={article.title}
              width={1000}
              height={560}
              priority
              className="h-auto w-full object-cover"
              unoptimized={article.featured_image_url.startsWith("http")}
            />
          </div>
        )}

        <div
          className="prose-article"
          dangerouslySetInnerHTML={{ __html: safeHtml }}
        />

        {/* Extra gallery images */}
        {article.gallery_images && article.gallery_images.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {article.gallery_images.map((url) => (
              <div
                key={url}
                className="overflow-hidden rounded-xl border border-gray-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={article.title}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-gray-50 px-4 py-12 md:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blogs/${r.slug}`}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                >
                  <p className="text-xs text-gray-500">
                    {formatDate(r.published_at || r.created_at)}
                  </p>
                  <h3 className="mt-1.5 font-bold text-gray-900">{r.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs text-gray-600">
                    {r.short_description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
