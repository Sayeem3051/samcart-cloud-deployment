"use client";

import Link from "next/link";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { useAuth } from "@/lib/auth/auth-context";

export default function AccountOverviewPage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AccountLayout title="Overview">
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
              Welcome back, {user?.first_name ?? "Customer"}
            </h2>
            <p className="mt-2 text-sm text-muted">
              Your account is now connected to the live authentication API.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.25rem] border border-line bg-canvas p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Role
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-ink">
                {user?.role ?? "USER"}
              </p>
              <p className="mt-2 text-sm text-muted">
                Authorization level for this account.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-line bg-canvas p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Email
              </p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.03em] text-ink">
                {user?.email}
              </p>
              <p className="mt-2 text-sm text-muted">Primary login identity.</p>
            </div>
            <div className="rounded-[1.25rem] border border-line bg-canvas p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Verification
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-ink">
                {user?.email_verified ? "Verified" : "Pending"}
              </p>
              <p className="mt-2 text-sm text-muted">
                Email verification status.
              </p>
            </div>
          </div>

          <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">Quick actions</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/account/profile"
                className="rounded-xl2 bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Edit profile
              </Link>
              <Link
                href="/account/addresses"
                className="rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
              >
                Manage addresses
              </Link>
              <Link
                href="/wishlist"
                className="rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
              >
                Open wishlist
              </Link>
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
                >
                  Open admin
                </Link>
              )}
            </div>
          </div>

          <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">Security</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Session, role checks, and protected routes are now enforced
              through the Flask API and JWT flow.
            </p>
          </div>
        </div>
      </AccountLayout>
      <Footer />
    </main>
  );
}
