"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart-context";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useWishlist } from "@/lib/wishlist/wishlist-context";
import { useAuth } from "@/lib/auth/auth-context";

export function Header() {
  const router = useRouter();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, isAdmin, isInitializing, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[rgba(250,250,248,0.78)] backdrop-blur-xl dark:bg-[rgba(7,8,11,0.65)]">
      <div className="shell flex items-center justify-between gap-6 py-4">
        <div className="flex items-center gap-12">
          <Link
            href="/"
            className="text-xl font-semibold tracking-[-0.06em] text-ink"
          >
            SamCart
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative py-1 text-sm text-slate transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-forest after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/wishlist"
            className="flex items-center gap-1.5 text-sm text-slate transition-colors hover:text-ink"
          >
            Wishlist
            <AnimatePresence mode="popLayout">
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-line bg-surface px-1 text-[11px] font-medium text-ink"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-1.5 text-sm text-slate transition-colors hover:text-ink"
          >
            Cart
            <AnimatePresence mode="popLayout">
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1 text-[11px] font-medium text-white"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <ThemeToggle />

          {isInitializing ? (
            <span className="text-sm text-muted">Loading…</span>
          ) : user ? (
            <div className="flex items-center gap-2">
              {isAdmin ? (
                <Button href="/admin" variant="secondary">
                  Admin
                </Button>
              ) : (
                <Button href="/account" variant="secondary">
                  {user.first_name}
                </Button>
              )}
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  router.push("/login");
                }}
                className="rounded-xl2 border border-line px-4 py-3 text-sm font-medium text-slate transition hover:border-forest hover:text-forest"
              >
                Logout
              </button>
            </div>
          ) : (
            <Button href="/login" variant="secondary">
              Sign in
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
