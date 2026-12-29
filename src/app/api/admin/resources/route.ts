import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { resourceSchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";

export async function GET() {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { data, error } = await ctx.db
    .from("resources")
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
  const parsed = resourceSchema.safeParse({
    ...body,
    slug: body.slug ? slugify(body.slug) : slugify(body.title || ""),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid resource data" },
      { status: 400 }
    );
  }
  const { data, error } = await ctx.db
    .from("resources")
    .insert(parsed.data)
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data }, { status: 201 });
}
