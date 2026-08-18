import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { ToastProvider } from "@/lib/toast-context";
import AdminShell from "@/components/admin/AdminShell";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const isAdmin = headersList.get("x-is-admin") === "1";
  const email = headersList.get("x-user-email") || null;

  // The proxy already verified is_admin against the database before this
  // request reached the app — this is a cheap defense-in-depth check, not
  // the source of truth, so it doesn't need its own DB round trip.
  if (!isAdmin) redirect("/admin/login");

  return (
    <ToastProvider>
      <AdminShell email={email}>{children}</AdminShell>
    </ToastProvider>
  );
}
