"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { formatPrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { isSoldOut, type StoreProduct } from "@/lib/product-helpers";
import SectionHeading from "./SectionHeading";

export default function AccessoriesCarousel({ items }: { items: StoreProduct[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const scroll = (dir: number) => {
    scrollerRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading eyebrow="Finishing touches" title="Accessories" href="/shop?category=Accessories" />

      <div className="relative">
        <div
          ref={scrollerRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((a) => {
            const soldOut = isSoldOut(a);
            const firstAvailable = a.sizes.find((s) => s.stock > 0)?.size ?? a.sizes[0]?.size ?? "ONE SIZE";
            return (
              <div key={a.id} className="w-[240px] shrink-0">
                <Link href={`/product/${a.slug}`} className="block relative aspect-square overflow-hidden bg-cream-soft">
                  {a.image_url && <Image src={a.image_url} alt={a.name} fill sizes="240px" className="object-cover" />}
                </Link>
                <p className="text-sm font-medium mt-3">{a.name}</p>
                <p className="text-sm text-ink/60">{formatPrice(a.price)}</p>
                <button
                  disabled={soldOut}
                  onClick={() => addToCart(a, firstAvailable)}
                  className={`mt-2 w-full text-[11px] tracking-[0.15em] uppercase font-medium py-2.5 border transition-colors ${
                    soldOut
                      ? "border-line text-ink/30 cursor-not-allowed"
                      : "border-ink hover:bg-ink hover:text-cream"
                  }`}
                >
                  {soldOut ? "Sold Out" : "Add to Bag"}
                </button>
              </div>
            );
          })}
        </div>

        <button
          aria-label="Scroll left"
          onClick={() => scroll(-1)}
          className="hidden sm:flex absolute -left-4 top-1/3 -translate-y-1/2 w-10 h-10 items-center justify-center bg-cream border border-line rounded-full shadow-sm hover:bg-ink hover:text-cream transition-colors"
        >
          &#8592;
        </button>
        <button
          aria-label="Scroll right"
          onClick={() => scroll(1)}
          className="hidden sm:flex absolute -right-4 top-1/3 -translate-y-1/2 w-10 h-10 items-center justify-center bg-cream border border-line rounded-full shadow-sm hover:bg-ink hover:text-cream transition-colors"
        >
          &#8594;
        </button>
      </div>
    </section>
  );
}
