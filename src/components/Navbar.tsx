"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

const links = [
  { label: "New In", href: "/shop?category=New" },
  { label: "Dresses", href: "/shop?category=Dresses" },
  { label: "Tops", href: "/shop?category=Tops" },
  { label: "Outerwear", href: "/shop?category=Outerwear" },
  { label: "Denim", href: "/shop?category=Denim" },
  { label: "Accessories", href: "/shop?category=Accessories" },
  { label: "Journal", href: "/blog" },
];

export default function Navbar({ userEmail }: { userEmail: string | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            className="lg:hidden -ml-2 p-2"
            aria-label="Open menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="block w-6 h-px bg-ink mb-1.5" />
            <span className="block w-6 h-px bg-ink mb-1.5" />
            <span className="block w-6 h-px bg-ink" />
          </button>

          <Link
            href="/"
            className="font-display text-2xl sm:text-3xl tracking-[0.15em] font-medium"
          >
            OMAAKA
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-xs tracking-[0.15em] uppercase font-medium text-ink/80 hover:text-ink transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 sm:gap-5">
            <button aria-label="Search" className="hidden sm:block hover:opacity-60 transition-opacity">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <Link
              href={userEmail ? "/account" : "/login"}
              aria-label={userEmail ? "Account" : "Sign in"}
              className="hidden sm:block hover:opacity-60 transition-opacity"
              title={userEmail ?? undefined}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </Link>
            <button
              aria-label="Open cart"
              onClick={openCart}
              className="relative hover:opacity-60 transition-opacity"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 8h12l-1 12H7L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-ink text-cream text-[10px] flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="lg:hidden flex flex-col gap-4 pb-6">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-[0.15em] uppercase font-medium"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={userEmail ? "/account" : "/login"}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.15em] uppercase font-medium"
            >
              {userEmail ? "My Account" : "Sign In"}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
