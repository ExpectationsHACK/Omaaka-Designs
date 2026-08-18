import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-ink">
      <Image
        src="https://picsum.photos/seed/omaaka-hero-lagos/1800/1200"
        alt="OMAAKA new season lookbook, contemporary Nigerian ready-to-wear"
        fill
        priority
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-20">
        <p className="text-cream/80 text-xs tracking-[0.3em] uppercase mb-4">
          The Lagos Atelier Edit &mdash; Chapter I
        </p>
        <h1 className="font-display text-cream text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-2xl">
          Heritage cloth,
          <br />
          tailored forward.
        </h1>
        <p className="text-cream/70 text-sm sm:text-base mt-6 max-w-md">
          Ankara, adire and aso-oke reimagined as contemporary ready-to-wear —
          cut and finished in our Lagos atelier.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/shop"
            className="bg-cream text-ink px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-blush transition-colors"
          >
            Shop New Arrivals
          </Link>
          <Link
            href="/shop?category=Dresses"
            className="border border-cream/60 text-cream px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-cream hover:text-ink transition-colors"
          >
            Shop Dresses
          </Link>
        </div>
      </div>
    </section>
  );
}
