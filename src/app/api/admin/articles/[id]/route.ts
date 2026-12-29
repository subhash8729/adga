import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { articleSchema } from "@/lib/validation/schemas";
import { sanitizeRichText, slugify } from "@/lib/utils";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;

  const { data, error } = await ctx.db
    .from("articles")
    .select("*, category:article_categories(*)")
    .eq("id", id)
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 404 });
  return NextResponse.json({ item: data });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const body = await request.json();

  // Allow quick status toggle
  if (Object.keys(body).length === 1 && body.status) {
    const update: Record<string, unknown> = { status: body.status };
    if (body.status === "published") update.published_at = new Date().toISOString();
    const { data, error } = await ctx.db
      .from("articles")
      .update(update)
      .eq("id", id)
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ item: data });
  }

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

  const { data, error } = await ctx.db
    .from("articles")
    .update({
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
      ...(v.status === "published" ? { published_at: new Date().toISOString() } : {}),
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;

  const { error } = await ctx.db.from("articles").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
