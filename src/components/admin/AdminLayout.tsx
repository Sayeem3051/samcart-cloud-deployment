"use client";

import Link from "next/link";

import { useAuth } from "@/lib/auth/auth-context";

const nav = [
  { label: "Overview", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Categories", href: "/admin/categories" },
  { label: "Inventory", href: "/admin/inventory" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Customers", href: "/admin/customers" },
  { label: "Sales analytics", href: "/admin/analytics" },
  { label: "Discounts", href: "/admin/discounts" },
  { label: "Reviews", href: "/admin/reviews" },
  { label: "Reports", href: "/admin/reports" },
];

export function AdminLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { user } = useAuth();

  return (
    <section className="shell grid gap-10 py-10 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-6">
        <div className="rounded-[1.5rem] border border-line bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Admin
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted">
            Operational control plane for {user?.first_name ?? "administrator"}.
          </p>
        </div>

        <nav className="rounded-[1.5rem] border border-line bg-surface p-3">
          {nav.map((item) => (
            <Link
              key={`${item.href}:${item.label}`}
              href={item.href}
              className="block rounded-xl2 px-4 py-3 text-sm font-semibold text-slate transition hover:bg-canvas hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-line bg-surface p-4">
          <div className="flex items-center gap-3">
            <input
              placeholder="Search admin..."
              className="h-10 w-64 rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
            />
            <span className="hidden text-xs font-semibold uppercase tracking-[0.22em] text-muted md:block">
              SamCart Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest">
              Notifications
            </button>
            <button className="rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest">
              {user?.email ?? "Admin"}
            </button>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-line bg-surface p-6 md:p-8">
          {children}
        </div>
      </div>
    </section>
  );
}
