import Link from "next/link";

export default function SectionHeading({
  eyebrow,
  title,
  href,
  cta = "View All",
}: {
  eyebrow?: string;
  title: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        {eyebrow && (
          <p className="text-xs tracking-[0.25em] uppercase text-blush font-medium mb-2">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="hidden sm:block text-xs tracking-[0.2em] uppercase font-medium border-b border-ink pb-1 hover:opacity-60 transition-opacity"
        >
          {cta}
        </Link>
      )}
    </div>
  );
}
