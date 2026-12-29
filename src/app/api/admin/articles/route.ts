import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { articleSchema } from "@/lib/validation/schemas";
import { sanitizeRichText, slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "all";
  const q = searchParams.get("q")?.trim() || "";

  let query = ctx.db
    .from("articles")
    .select("*, category:article_categories(*)")
    .order("created_at", { ascending: false });

  if (["draft", "scheduled", "published"].includes(status)) {
    query = query.eq("status", status);
  }
  if (q) {
    const clean = q.replace(/[%,]/g, "");
    query = query.or(`title.ilike.%${clean}%,slug.ilike.%${clean}%`);
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;

  const body = await request.json();
  const parsed = articleSchema.safeParse({
    ...body,
    slug: body.slug ? slugify(body.slug) : slugify(body.title || ""),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid article data" },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const now = new Date().toISOString();

  const { data, error } = await ctx.db
    .from("articles")
    .insert({
      title: v.title,
      slug: v.slug,
      short_description: v.short_description || null,
      content_html: sanitizeRichText(v.content_html),
      featured_image_url: v.featured_image_url || null,
      gallery_images: v.gallery_images ?? [],
      category_id: v.category_id || null,
      author_name: v.author_name,
      author_role: v.author_role || null,
      status: v.status,
      focus_keyword: v.focus_keyword || null,
      secondary_keyword: v.secondary_keyword || null,
      seo_title: v.seo_title || v.title,
      seo_description: v.seo_description || v.short_description || null,
      og_image_url: v.og_image_url || v.featured_image_url || null,
      canonical_url: v.canonical_url || null,
      scheduled_at: v.status === "scheduled" ? v.scheduled_at || null : null,
      published_at: v.status === "published" ? now : null,
    })
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data }, { status: 201 });
}
