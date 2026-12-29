import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { courseSchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const body = await request.json();
  const parsed = courseSchema.partial().safeParse({
    ...body,
    ...(body.slug ? { slug: slugify(body.slug) } : {}),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid course data" },
      { status: 400 }
    );
  }
  const payload = { ...parsed.data };
  if ("category_id" in payload && !payload.category_id) {
    payload.category_id = null;
  }
  const { data, error } = await ctx.db
    .from("courses")
    .update(payload)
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
  const { error } = await ctx.db.from("courses").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
