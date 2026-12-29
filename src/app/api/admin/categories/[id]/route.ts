import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { categorySchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";

function tableFor(type: string) {
  return type === "article" ? "article_categories" : "course_categories";
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const body = await request.json();
  const type = body.type === "article" ? "article" : "course";

  const parsed = categorySchema.partial().safeParse({
    ...body,
    ...(body.slug ? { slug: slugify(body.slug) } : {}),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category data" },
      { status: 400 }
    );
  }
  const { data, error } = await ctx.db
    .from(tableFor(type))
    .update(parsed.data)
    .eq("id", id)
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const type = new URL(request.url).searchParams.get("type") || "course";

  // Prevent accidental deletion when referenced by existing content
  const refTable = type === "article" ? "articles" : "courses";
  const { count } = await ctx.db
    .from(refTable)
    .select("id", { count: "exact", head: true })
    .eq("category_id", id);

  if (count && count > 0) {
    return NextResponse.json(
      {
        error: `Cannot delete this category because it is linked to ${count} ${refTable}. Reassign or delete them first.`,
      },
      { status: 409 }
    );
  }

  const { error } = await ctx.db.from(tableFor(type)).delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
