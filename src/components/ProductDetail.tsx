"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { isSoldOut, displayBadge, type StoreProduct } from "@/lib/product-helpers";

export default function ProductDetail({ product }: { product: StoreProduct }) {
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const soldOut = isSoldOut(product);
  const badge = displayBadge(product);

  return (
    <div className="lg:pt-4">
      {badge && (
        <span className="inline-block text-[10px] tracking-[0.15em] uppercase font-medium bg-ink text-cream px-2.5 py-1 mb-4">
          {badge}
        </span>
      )}
      <h1 className="font-display text-3xl sm:text-4xl mb-2">{product.name}</h1>
      <p className="text-sm text-ink/50 mb-4">{product.color}</p>
      <p className="text-xl mb-6">
        {product.compare_at_price && (
          <span className="line-through text-ink/40 mr-3">{formatPrice(product.compare_at_price)}</span>
        )}
        <span className={product.compare_at_price ? "text-blush font-medium" : ""}>
          {formatPrice(product.price)}
        </span>
      </p>

      <p className="text-sm text-ink/70 leading-relaxed mb-8 max-w-md">{product.description}</p>

      <div className="mb-8">
        <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">
          Size {size ? `— ${size}` : ""}
        </p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s.size}
              disabled={s.stock <= 0}
              onClick={() => setSize(s.size)}
              className={`min-w-11 h-11 px-3 text-xs border transition-colors ${
                size === s.size ? "border-ink bg-ink text-cream" : "border-line hover:border-ink"
              } ${s.stock <= 0 ? "opacity-40 cursor-not-allowed line-through" : ""}`}
            >
              {s.size}
            </button>
          ))}
        </div>
      </div>

      <button
        disabled={soldOut}
        onClick={() => {
          if (!size) return;
          addToCart(product, size);
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
        className={`w-full sm:w-auto sm:min-w-[280px] text-xs tracking-[0.2em] uppercase font-medium py-4 px-10 border transition-colors ${
          soldOut
            ? "border-line text-ink/30 cursor-not-allowed"
            : "border-ink bg-ink text-cream hover:bg-ink-soft"
        }`}
      >
        {soldOut ? "Sold Out" : added ? "Added ✓" : size ? "Add to Bag" : "Select a Size"}
      </button>

      <div className="mt-10 pt-8 border-t border-line">
        <p className="text-xs tracking-[0.15em] uppercase font-medium mb-3">Details</p>
        <ul className="space-y-1.5">
          {product.details.map((d) => (
            <li key={d} className="text-sm text-ink/70">
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
