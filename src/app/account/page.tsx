import { getUser, getProfile } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/data";
import { signOutAction } from "@/lib/actions/auth";

export default async function AccountPage() {
  const user = await getUser();
  const profile = await getProfile();
  const supabase = await createClient();

  const { data: orders } = user
    ? await supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="font-display text-4xl mb-2">My Account</h1>
          <p className="text-sm text-ink/60">
            {profile?.full_name ? `${profile.full_name} — ` : ""}
            {user?.email}
          </p>
        </div>
        <form action={signOutAction}>
          <button
            type="submit"
            className="text-xs tracking-[0.15em] uppercase font-medium border border-ink px-5 py-3 hover:bg-ink hover:text-cream transition-colors"
          >
            Sign Out
          </button>
        </form>
      </div>

      <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-4">Order History</h2>

      {!orders || orders.length === 0 ? (
        <p className="text-sm text-ink/60">You haven&rsquo;t placed any orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="border border-line p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-sm font-medium">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-xs text-ink/50">
                    {new Date(order.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span className="text-[10px] tracking-[0.15em] uppercase font-medium bg-cream-soft border border-line px-2.5 py-1">
                  {order.status}
                </span>
              </div>
              <ul className="space-y-1 mb-4">
                {order.order_items.map((item) => (
                  <li key={item.id} className="text-sm text-ink/70 flex justify-between">
                    <span>
                      {item.qty} &times; {item.product_name} ({item.size})
                    </span>
                    <span>{formatPrice(item.price * item.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between text-sm font-medium pt-3 border-t border-line">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
