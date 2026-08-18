import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/data";
import { updateOrderStatus } from "@/lib/actions/admin";
import OrderStatusForm from "@/components/admin/OrderStatusForm";

type ShippingAddress = {
  first_name?: string;
  last_name?: string;
  address?: string;
  city?: string;
  postal_code?: string;
};

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: order } = await supabase.from("orders").select("*").eq("id", id).single();
  if (!order) notFound();

  const { data: items } = await supabase.from("order_items").select("*").eq("order_id", id);
  const address = (order.shipping_address ?? {}) as ShippingAddress;

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl mb-2">Order #{order.id.slice(0, 8).toUpperCase()}</h1>
      <p className="text-sm text-ink/50 mb-8">
        Placed {new Date(order.created_at).toLocaleString("en-US")}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">Customer</p>
          <p className="text-sm">{order.contact_email}</p>
        </div>
        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">Shipping Address</p>
          <p className="text-sm text-ink/70">
            {address.first_name} {address.last_name}
            <br />
            {address.address}
            <br />
            {address.city}, {address.postal_code}
          </p>
        </div>
      </div>

      <div className="border border-line bg-white p-6 mb-8">
        <p className="text-xs tracking-[0.15em] uppercase font-medium mb-4">Items</p>
        <ul className="space-y-2 mb-4">
          {(items ?? []).map((item) => (
            <li key={item.id} className="flex justify-between text-sm">
              <span>
                {item.qty} &times; {item.product_name} ({item.size})
              </span>
              <span>{formatPrice(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-line pt-4 space-y-1">
          <div className="flex justify-between text-sm text-ink/60">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-ink/60">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
          </div>
          <div className="flex justify-between text-base font-medium pt-2 border-t border-line">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="border border-line bg-white p-6">
        <p className="text-xs tracking-[0.15em] uppercase font-medium mb-4">Update Status</p>
        <OrderStatusForm initialStatus={order.status} action={updateOrderStatus.bind(null, order.id)} />
      </div>
    </div>
  );
}
