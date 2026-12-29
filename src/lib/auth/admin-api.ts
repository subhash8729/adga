import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getAdminContext() {
  const admin = await requireAdmin();
  if (!admin) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  const db = createAdminSupabaseClient() ?? (await createServerSupabaseClient());
  if (!db) {
    return {
      error: NextResponse.json(
        { error: "Database not configured" },
        { status: 503 }
      ),
    };
  }
  return { admin, db };
}
