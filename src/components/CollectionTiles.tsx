import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function CollectionTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading eyebrow="Curated for you" title="Explore Collections" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {collections.map((c) => (
          <Link key={c.slug} href={`/shop?category=${encodeURIComponent(c.title)}`} className="group relative block aspect-[3/4] overflow-hidden bg-cream-soft">
            <Image
              src={c.image}
              alt={c.title}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
              <p className="font-display text-2xl mb-1">{c.title}</p>
              <p className="text-xs text-cream/70 tracking-wide">{c.subtitle}</p>
              <span className="inline-block mt-4 text-[11px] tracking-[0.2em] uppercase font-medium border-b border-cream/60 pb-1 group-hover:border-cream">
                Shop Now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
