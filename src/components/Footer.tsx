import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "New In", href: "/shop?category=New" },
      { label: "Dresses", href: "/shop?category=Dresses" },
      { label: "Outerwear", href: "/shop?category=Outerwear" },
      { label: "Accessories", href: "/shop?category=Accessories" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Journal", href: "/blog" },
      { label: "Sustainability", href: "/about" },
      { label: "Careers", href: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping & Returns", href: "/contact" },
      { label: "Size Guide", href: "/contact" },
      { label: "FAQ", href: "/contact" },
    ],
  },
];

const trust = [
  { title: "Secured Payment", body: "Checkout with confidence, every time." },
  { title: "Express Shipping", body: "Delivered to your door in 2-4 days." },
  { title: "Live Chat", body: "Our stylists are here to help." },
  { title: "Easy Returns", body: "30 days to change your mind." },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 border-b border-line-dark">
        {trust.map((t) => (
          <div key={t.title}>
            <p className="text-xs tracking-[0.15em] uppercase font-medium mb-1">{t.title}</p>
            <p className="text-xs text-cream/60">{t.body}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="col-span-2">
          <p className="font-display text-2xl tracking-[0.15em] mb-4">OMAAKA</p>
          <p className="text-sm text-cream/60 max-w-xs">
            Contemporary Nigerian ready-to-wear — ankara, adire and aso-oke reimagined in
            considered tailoring, cut in our Lagos atelier.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs tracking-[0.2em] uppercase font-medium mb-4">{col.title}</p>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-cream/60 hover:text-cream transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 border-t border-line-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/50">
        <p>&copy; {new Date().getFullYear()} OMAAKA. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-cream transition-colors">Instagram</Link>
          <Link href="#" className="hover:text-cream transition-colors">Pinterest</Link>
          <Link href="#" className="hover:text-cream transition-colors">TikTok</Link>
        </div>
      </div>
    </footer>
  );
}
