import AdminLoginForm from "@/components/admin/AdminLoginForm";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}) {
  const { redirect, error } = await searchParams;

  const message =
    error === "not_authorized"
      ? "That account doesn't have admin access."
      : undefined;

  return <AdminLoginForm redirectTo={redirect || "/admin"} message={message} />;
}
