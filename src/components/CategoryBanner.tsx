import Image from "next/image";
import Link from "next/link";
import { categoryBanners } from "@/lib/data";

export default function CategoryBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {categoryBanners.map((c) => (
          <Link
            key={c.name}
            href={`/shop?category=${encodeURIComponent(c.name)}`}
            className="group relative block aspect-[16/10] overflow-hidden bg-ink"
          >
            <Image
              src={c.image}
              alt={c.name}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-ink/20 flex flex-col items-center justify-center text-center">
              <p className="font-display text-cream text-3xl sm:text-4xl mb-4">{c.name}</p>
              <span className="text-cream text-[11px] tracking-[0.2em] uppercase font-medium border-b border-cream/70 pb-1 group-hover:border-cream">
                Shop
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
