import AuthForm from "@/components/auth/AuthForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; message?: string }>;
}) {
  const { redirect, message } = await searchParams;
  return <AuthForm mode="login" redirectTo={redirect || "/account"} message={message} />;
}
