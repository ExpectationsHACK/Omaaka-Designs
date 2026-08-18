import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/data";
import { ReceiptIcon } from "@/components/icons";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  fulfilled: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl mb-8 flex items-center gap-3">
        <ReceiptIcon className="w-7 h-7 text-blush" />
        Orders
      </h1>

      <div className="bg-white border border-line overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-line text-left text-xs tracking-[0.15em] uppercase text-ink/50">
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {(orders ?? []).map((order) => (
              <tr key={order.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-medium">#{order.id.slice(0, 8).toUpperCase()}</td>
                <td className="px-4 py-3 text-ink/60">{order.contact_email}</td>
                <td className="px-4 py-3 text-ink/60">
                  {new Date(order.created_at).toLocaleDateString("en-US")}
                </td>
                <td className="px-4 py-3">{formatPrice(order.total)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] tracking-[0.15em] uppercase font-medium px-2 py-1 ${
                      statusStyles[order.status] ?? "bg-cream-soft text-ink/50"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/orders/${order.id}`} className="text-xs hover:underline">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!orders || orders.length === 0) && (
          <p className="text-sm text-ink/50 text-center py-12">No orders yet.</p>
        )}
      </div>
    </div>
  );
}
