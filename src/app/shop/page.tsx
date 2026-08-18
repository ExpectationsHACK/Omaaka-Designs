import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";
import { CATEGORIES } from "@/lib/types";

const categories = ["All", ...CATEGORIES];
const validFilters = ["All", "New", ...CATEGORIES];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = category && validFilters.includes(category) ? category : "All";
  const items = await getAllProducts(active);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <p className="text-xs tracking-[0.25em] uppercase text-blush font-medium mb-2">
          {items.length} Styles
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">{active === "All" ? "Shop All" : active}</h1>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line pb-6">
        {categories.map((c) => (
          <Link
            key={c}
            href={c === "All" ? "/shop" : `/shop?category=${encodeURIComponent(c)}`}
            className={`text-xs tracking-[0.15em] uppercase font-medium px-4 py-2 border transition-colors ${
              active === c ? "border-ink bg-ink text-cream" : "border-line text-ink/70 hover:border-ink"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-ink/50 py-16 text-center">
          No products here yet — check back soon, or browse another category.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 mt-10">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
