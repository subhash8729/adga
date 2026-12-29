import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { newsflashSchema } from "@/lib/validation/schemas";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const body = await request.json();
  const parsed = newsflashSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid newsflash item" },
      { status: 400 }
    );
  }
  const v = { ...parsed.data };
  if ("start_date" in v && !v.start_date) v.start_date = null;
  if ("expiry_date" in v && !v.expiry_date) v.expiry_date = null;

  const { data, error } = await ctx.db
    .from("newsflash")
    .update(v)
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
  const { error } = await ctx.db.from("newsflash").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
