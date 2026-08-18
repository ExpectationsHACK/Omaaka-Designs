"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateOrderStatus(orderId: string, formData: FormData) {
  const status = String(formData.get("status") ?? "pending");
  const supabase = await createClient();
  const { error } = await supabase.from("orders").update({ status }).eq("id", orderId);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/orders");
  revalidatePath("/account");
}

export async function setAdminStatus(userId: string, makeAdmin: boolean) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user?.id === userId) throw new Error("You can't change your own admin status.");

  const { error } = await supabase.from("profiles").update({ is_admin: makeAdmin }).eq("id", userId);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/users");
}
