import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { AdminProfile } from "@/types/database";

export interface VerifiedAdmin {
  userId: string;
  email: string;
  profile: AdminProfile | null;
}

export async function requireAdmin(): Promise<VerifiedAdmin | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) return null;

  const allowlist = (process.env.ADMIN_EMAIL_ALLOWLIST || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  const isAllowlisted = allowlist.includes(user.email.toLowerCase());

  let profile: AdminProfile | null = null;
  let isProfileAdmin = false;

  try {
    const adminDb = createAdminSupabaseClient() ?? supabase;
    const { data } = await adminDb
      .from("admin_profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (data) {
      profile = data as AdminProfile;
      isProfileAdmin =
        profile.is_active === true &&
        ["super_admin", "admin", "editor"].includes(profile.role);
    }
  } catch {
    // Allowlisted admin still succeeds if admin_profiles permissions are pending
  }

  if (!isProfileAdmin && !isAllowlisted) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
    profile,
  };
}
