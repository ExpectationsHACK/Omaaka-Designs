"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/data";

export default function CartDrawer() {
  const { lines, isOpen, closeCart, removeLine, updateQty, subtotal } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-ink/40 transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-cream shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-line">
          <h2 className="text-sm tracking-[0.2em] uppercase font-medium">
            Your Bag ({lines.reduce((s, l) => s + l.qty, 0)})
          </h2>
          <button onClick={closeCart} aria-label="Close cart" className="text-xl leading-none">
            &times;
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {lines.length === 0 && (
            <p className="text-sm text-ink/60 pt-10 text-center">Your bag is empty.</p>
          )}
          {lines.map((line) => (
            <div key={`${line.product.id}-${line.size}`} className="flex gap-4">
              <div className="relative w-20 h-24 shrink-0 bg-cream-soft overflow-hidden">
                {line.product.image_url && (
                  <Image src={line.product.image_url} alt={line.product.name} fill className="object-cover" />
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium">{line.product.name}</p>
                  <p className="text-xs text-ink/60 mt-0.5">
                    {line.product.color} / {line.size}
                  </p>
                  <p className="text-sm mt-1">{formatPrice(line.product.price)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-line">
                    <button
                      className="w-7 h-7 text-sm"
                      onClick={() => updateQty(line.product.id, line.size, line.qty - 1)}
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm">{line.qty}</span>
                    <button
                      className="w-7 h-7 text-sm"
                      onClick={() => updateQty(line.product.id, line.size, line.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-xs uppercase tracking-wide text-ink/50 hover:text-ink"
                    onClick={() => removeLine(line.product.id, line.size)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-6 py-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="uppercase tracking-wide">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block text-center bg-ink text-cream py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors"
            >
              Checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
