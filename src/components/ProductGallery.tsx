"use client";

import Image from "next/image";
import { useState } from "react";
import type { StoreProduct } from "@/lib/product-helpers";

export default function ProductGallery({ product }: { product: StoreProduct }) {
  const images = [product.image_url, product.image2_url].filter(Boolean) as string[];
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return <div className="aspect-[4/5] bg-cream-soft" />;
  }

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-soft">
        <Image src={images[active]} alt={product.name} fill priority className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 mt-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative w-20 aspect-[4/5] overflow-hidden bg-cream-soft border ${
                active === i ? "border-ink" : "border-transparent"
              }`}
            >
              <Image src={img} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
