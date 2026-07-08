"use client";

import Link from "next/link";

import { useAuth } from "@/lib/auth/auth-context";

const links = [
  { label: "Overview", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "Profile", href: "/account/profile" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Settings", href: "/account/settings" },
];

export function AccountLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { user } = useAuth();

  return (
    <section className="shell grid gap-10 py-10 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6">
        <div className="rounded-[1.5rem] border border-line bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Account
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted">
            Signed in as {user?.first_name} {user?.last_name}
          </p>
          <p className="mt-1 text-xs text-muted">{user?.email}</p>
        </div>

        <nav className="rounded-[1.5rem] border border-line bg-surface p-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-xl2 px-4 py-3 text-sm font-semibold text-slate transition hover:bg-canvas hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/wishlist"
            className="mt-1 block rounded-xl2 px-4 py-3 text-sm font-semibold text-slate transition hover:bg-canvas hover:text-ink"
          >
            Wishlist
          </Link>
        </nav>
      </aside>

      <div className="rounded-[1.75rem] border border-line bg-surface p-6 md:p-8">
        {children}
      </div>
    </section>
  );
}
