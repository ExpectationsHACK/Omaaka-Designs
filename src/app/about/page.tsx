import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[50vh] min-h-[380px] bg-ink">
        <Image
          src="https://picsum.photos/seed/omaaka-lagos-studio/1800/900"
          alt="OMAAKA atelier in Lagos, Nigeria"
          fill
          className="object-cover opacity-60"
        />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <h1 className="font-display text-cream text-4xl sm:text-6xl">Our Story</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-blush font-medium mb-4">
          Founded 2019 &middot; Lagos, Nigeria
        </p>
        <h2 className="font-display text-3xl mb-6">
          Contemporary Nigerian fashion, tailored for the world.
        </h2>
        <p className="text-ink/70 leading-relaxed mb-6">
          OMAAKA began as a small Lagos atelier dedicated to a single idea: that West African
          textile heritage deserves a contemporary silhouette. Every piece we make starts with
          cloth — hand-woven aso-oke, resist-dyed adire, wax-print ankara — reinterpreted through
          considered, ready-to-wear tailoring built to outlast the trend cycle.
        </p>
        <p className="text-ink/70 leading-relaxed">
          Today we work hand-in-hand with weavers, dyers and a small network of family-run
          ateliers across Lagos and Abeokuta, producing considered collections twice a year. No
          overproduction, no filler — just the pieces you&rsquo;ll reach for from the office to
          owambe season.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line">
        {[
          { title: "Rooted in Heritage", body: "Ankara, adire and aso-oke sourced from West African weavers and dyers." },
          { title: "Built to Last", body: "Considered construction meant to be worn for years, not one owambe." },
          { title: "Small Batch", body: "Limited runs cut in our Lagos atelier — never overproduced, never on clearance racks." },
        ].map((v) => (
          <div key={v.title} className="bg-cream p-10 text-center">
            <p className="font-display text-xl mb-2">{v.title}</p>
            <p className="text-sm text-ink/60">{v.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
