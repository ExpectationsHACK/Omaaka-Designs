export default function Loading() {
  const letters = "OMAAKA".split("");

  return (
    <div className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center gap-6">
      <div className="flex gap-1 sm:gap-2">
        {letters.map((letter, i) => (
          <span
            key={i}
            className="font-display text-cream text-4xl sm:text-6xl tracking-[0.15em] animate-omaaka-letter"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="relative w-40 h-px bg-cream/15 overflow-hidden">
        <div className="absolute inset-y-0 w-1/3 bg-cream/70 animate-omaaka-scan" />
      </div>
    </div>
  );
}
