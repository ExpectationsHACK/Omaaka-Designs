"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";
import type { StoreProduct } from "@/lib/product-helpers";

const tabs = ["New", "Back In Stock"] as const;

export default function NewArrivalsGrid({
  newItems,
  backInStockItems,
}: {
  newItems: StoreProduct[];
  backInStockItems: StoreProduct[];
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("New");
  const items = tab === "New" ? newItems : backInStockItems;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading eyebrow="Fresh off the runway" title="New Arrivals" href="/shop" />

      <div className="flex gap-6 mb-8 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 text-xs tracking-[0.2em] uppercase font-medium border-b-2 -mb-px transition-colors ${
              tab === t ? "border-ink text-ink" : "border-transparent text-ink/40 hover:text-ink/70"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-ink/50 py-10">Nothing to show here yet — check back soon.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
