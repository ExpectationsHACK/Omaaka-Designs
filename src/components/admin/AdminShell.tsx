"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { signOutAction } from "@/lib/actions/auth";
import {
  GridIcon,
  BoxIcon,
  DocumentIcon,
  ReceiptIcon,
  UsersIcon,
  LogoutIcon,
  StoreIcon,
  MenuIcon,
  XIcon,
} from "@/components/icons";

const links = [
  { label: "Dashboard", href: "/admin", icon: GridIcon },
  { label: "Products", href: "/admin/products", icon: BoxIcon },
  { label: "Blog", href: "/admin/blog", icon: DocumentIcon },
  { label: "Orders", href: "/admin/orders", icon: ReceiptIcon },
  { label: "Users", href: "/admin/users", icon: UsersIcon },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1">
      {links.map((l) => {
        const Icon = l.icon;
        const active = isActive(pathname, l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-3 py-2.5 text-xs tracking-[0.15em] uppercase font-medium transition-colors ${
              active ? "bg-cream text-ink" : "text-cream/70 hover:text-cream hover:bg-cream/10"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

function AccountFooter({ email }: { email: string | null }) {
  return (
    <div className="p-6 border-t border-cream/10">
      <p className="text-xs text-cream/50 mb-3 truncate">{email}</p>
      <Link
        href="/"
        className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-medium text-cream/60 hover:text-cream transition-colors mb-3"
      >
        <StoreIcon className="w-4 h-4" />
        View Store
      </Link>
      <form action={signOutAction}>
        <button
          type="submit"
          className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-medium text-cream/60 hover:text-cream transition-colors"
        >
          <LogoutIcon className="w-4 h-4" />
          Sign Out
        </button>
      </form>
    </div>
  );
}

export default function AdminShell({
  email,
  children,
}: {
  email: string | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-ink text-cream lg:min-h-screen">
        <div className="p-6">
          <Link href="/admin" className="font-display text-2xl tracking-[0.15em] block mb-1">
            OMAAKA
          </Link>
          <p className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-8">Admin Portal</p>
          <NavLinks pathname={pathname} />
        </div>
        <div className="mt-auto">
          <AccountFooter email={email} />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-40 w-full bg-ink text-cream flex items-center justify-between px-4 h-16">
        <Link href="/admin" className="font-display text-xl tracking-[0.15em]">
          OMAAKA
        </Link>
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          className="p-2 -mr-2"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </header>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-72 max-w-[85%] bg-ink text-cream flex flex-col">
            <div className="flex items-center justify-between p-6 pb-2">
              <p className="text-[10px] tracking-[0.2em] uppercase text-cream/40">Admin Portal</p>
              <button onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6">
              <NavLinks pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="mt-auto">
              <AccountFooter email={email} />
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">{children}</main>
    </div>
  );
}
