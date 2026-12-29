import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { categorySchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";

function tableFor(type: string) {
  return type === "article" ? "article_categories" : "course_categories";
}

export async function GET(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const type = new URL(request.url).searchParams.get("type") || "course";
  const { data, error } = await ctx.db
    .from(tableFor(type))
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const body = await request.json();
  const type = body.type === "article" ? "article" : "course";
  const parsed = categorySchema.safeParse({
    ...body,
    slug: body.slug ? slugify(body.slug) : slugify(body.name || ""),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category data" },
      { status: 400 }
    );
  }
  const { data, error } = await ctx.db
    .from(tableFor(type))
    .insert(parsed.data)
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data }, { status: 201 });
}
