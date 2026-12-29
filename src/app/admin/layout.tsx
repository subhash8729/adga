import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/login");
  }

  return <AdminShell adminEmail={admin.email}>{children}</AdminShell>;
}
