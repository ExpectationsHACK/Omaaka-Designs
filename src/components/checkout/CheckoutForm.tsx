"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";

const FREE_SHIPPING_THRESHOLD = 75000;
const FLAT_SHIPPING = 5000;

export default function CheckoutForm({ userEmail }: { userEmail: string }) {
  const { lines, subtotal, clearCart } = useCart();
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const shippingAddress = {
      first_name: String(formData.get("firstName") || ""),
      last_name: String(formData.get("lastName") || ""),
      address: String(formData.get("address") || ""),
      city: String(formData.get("city") || ""),
      postal_code: String(formData.get("postalCode") || ""),
    };
    const contactEmail = String(formData.get("email") || userEmail);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Your session expired — please sign in again.");
        setSubmitting(false);
        return;
      }

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          contact_email: contactEmail,
          shipping_address: shippingAddress,
          subtotal,
          shipping,
          total,
        })
        .select()
        .single();

      if (orderError || !order) {
        setError(orderError?.message ?? "Something went wrong placing your order.");
        setSubmitting(false);
        return;
      }

      const { error: itemsError } = await supabase.from("order_items").insert(
        lines.map((l) => ({
          order_id: order.id,
          product_id: l.product.id,
          product_name: l.product.name,
          size: l.size,
          price: l.product.price,
          qty: l.qty,
        }))
      );

      if (itemsError) {
        setError(itemsError.message);
        setSubmitting(false);
        return;
      }

      // Fire-and-forget — a failed/unconfigured email notification should
      // never block or fail the checkout itself.
      fetch("/api/notify-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.id,
          contactEmail,
          total,
          items: lines.map((l) => ({ name: l.product.name, size: l.size, qty: l.qty })),
        }),
      }).catch(() => {});

      clearCart();
      setPlacedOrderId(order.id);
    } catch {
      setError("Something went wrong placing your order. Please try again.");
      setSubmitting(false);
    }
  };

  if (placedOrderId) {
    return (
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-4xl mb-4">Order Received</h1>
        <p className="text-sm text-ink/60 mb-2">
          Order #{placedOrderId.slice(0, 8).toUpperCase()} has been recorded.
        </p>
        <p className="text-xs text-ink/40 mb-8">
          This is a demo checkout — no payment was actually processed.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/account"
            className="inline-block border border-ink px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink hover:text-cream transition-colors"
          >
            View Order
          </Link>
          <Link
            href="/shop"
            className="inline-block bg-ink text-cream px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Your bag is empty</h1>
        <Link
          href="/shop"
          className="inline-block bg-ink text-cream px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl mb-8">Checkout</h1>
        <p className="text-xs text-ink/50 mb-8 uppercase tracking-wide">
          Demo checkout — no real payment is collected.
        </p>

        {error && (
          <p className="mb-6 text-sm bg-red-50 border border-red-200 text-red-700 px-4 py-3">
            {error}
          </p>
        )}

        <form className="space-y-8" onSubmit={handleSubmit}>
          <div>
            <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">Contact</p>
            <input
              required
              name="email"
              type="email"
              defaultValue={userEmail}
              placeholder="Email"
              className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
            />
          </div>

          <div>
            <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">Shipping Address</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required name="firstName" placeholder="First name" className="border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink" />
              <input required name="lastName" placeholder="Last name" className="border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink" />
              <input required name="address" placeholder="Address" className="sm:col-span-2 border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink" />
              <input required name="city" placeholder="City" className="border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink" />
              <input required name="postalCode" placeholder="Postal code" className="border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink" />
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">Payment</p>
            <input
              placeholder="Card number (demo only)"
              className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-cream py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors disabled:opacity-50"
          >
            {submitting ? "Placing Order…" : `Place Order — ${formatPrice(total)}`}
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 bg-cream-soft p-6 h-fit">
        <p className="text-xs tracking-[0.15em] uppercase font-medium mb-6">Order Summary</p>
        <div className="space-y-4 mb-6">
          {lines.map((l) => (
            <div key={`${l.product.id}-${l.size}`} className="flex gap-3">
              <div className="relative w-16 h-20 shrink-0 bg-cream overflow-hidden">
                {l.product.image_url && (
                  <Image src={l.product.image_url} alt={l.product.name} fill className="object-cover" />
                )}
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-ink text-cream text-[10px] flex items-center justify-center">
                  {l.qty}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{l.product.name}</p>
                <p className="text-xs text-ink/50">
                  {l.product.color} / {l.size}
                </p>
              </div>
              <p className="text-sm">{formatPrice(l.product.price * l.qty)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-line pt-4 space-y-2">
          <div className="flex justify-between text-sm text-ink/60">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-ink/60">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          <div className="flex justify-between text-base font-medium pt-2 border-t border-line">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
