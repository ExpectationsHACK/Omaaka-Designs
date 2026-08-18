"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { isSoldOut, displayBadge, type StoreProduct } from "@/lib/product-helpers";

const badgeStyles: Record<string, string> = {
  NEW: "bg-ink text-cream",
  SALE: "bg-blush text-ink",
  "SOLD OUT": "bg-cream-soft text-ink/50 border border-line",
  "BACK IN STOCK": "bg-gold text-cream",
};

export default function ProductCard({ product }: { product: StoreProduct }) {
  const { addToCart } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const soldOut = isSoldOut(product);
  const badge = displayBadge(product);

  return (
    <div className="group">
      <Link href={`/product/${product.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-cream-soft">
        {product.image_url && (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          />
        )}
        {product.image2_url && (
          <Image
            src={product.image2_url}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] tracking-[0.15em] uppercase font-medium px-2.5 py-1 ${badgeStyles[badge] ?? "bg-ink text-cream"}`}
          >
            {badge}
          </span>
        )}
      </Link>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {product.sizes.map((s) => (
          <button
            key={s.size}
            disabled={s.stock <= 0}
            onClick={() => setSize(s.size)}
            className={`text-[10px] tracking-wide px-2 py-1 border transition-colors ${
              size === s.size ? "border-ink bg-ink text-cream" : "border-line text-ink/70 hover:border-ink"
            } ${s.stock <= 0 ? "opacity-40 cursor-not-allowed line-through" : ""}`}
          >
            {s.size}
          </button>
        ))}
      </div>

      <Link href={`/product/${product.slug}`} className="block mt-3">
        <p className="text-sm font-medium leading-snug">{product.name}</p>
        <p className="text-xs text-ink/50 mt-0.5">{product.color}</p>
        <p className="text-sm mt-1">
          {product.compare_at_price && (
            <span className="line-through text-ink/40 mr-2">{formatPrice(product.compare_at_price)}</span>
          )}
          <span className={product.compare_at_price ? "text-blush font-medium" : ""}>
            {formatPrice(product.price)}
          </span>
        </p>
      </Link>

      <button
        disabled={soldOut}
        onClick={() => size && addToCart(product, size)}
        className={`mt-3 w-full text-[11px] tracking-[0.15em] uppercase font-medium py-2.5 border transition-colors ${
          soldOut
            ? "border-line text-ink/30 cursor-not-allowed"
            : size
            ? "border-ink bg-ink text-cream hover:bg-ink-soft"
            : "border-ink text-ink hover:bg-ink hover:text-cream"
        }`}
      >
        {soldOut ? "Sold Out" : size ? "Add to Bag" : "Select Size"}
      </button>
    </div>
  );
}
