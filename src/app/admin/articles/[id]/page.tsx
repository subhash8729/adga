import { notFound } from "next/navigation";
import { ArticleEditorForm } from "@/components/admin/ArticleEditorForm";
import { requireAdmin } from "@/lib/auth/require-admin";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Article } from "@/types/database";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const admin = await requireAdmin();
  if (!admin) notFound();
  const { id } = await params;

  const db = createAdminSupabaseClient() ?? (await createServerSupabaseClient());
  if (!db) notFound();

  const { data } = await db
    .from("articles")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) notFound();
  return <ArticleEditorForm initialArticle={data as Article} />;
}
