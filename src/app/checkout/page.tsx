import { getUser } from "@/lib/supabase/auth";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export default async function CheckoutPage() {
  const user = await getUser();

  return <CheckoutForm userEmail={user?.email ?? ""} />;
}
