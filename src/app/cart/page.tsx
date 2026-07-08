"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { useCart } from "@/lib/cart-context";
import { getNewArrivals } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";

export default function CartPage() {
  const { items } = useCart();
  const suggestions = getNewArrivals(4);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />

      <section className="shell py-10">
        <h1 className="section-title mb-8">Shopping Cart</h1>

        {items.length > 0 ? (
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="rounded-[1.5rem] border border-line bg-surface p-6">
              {items.map((item) => (
                <CartItemRow key={item.slug} item={item} />
              ))}
            </div>
            <OrderSummary />
          </div>
        ) : (
          <div className="rounded-[1.75rem] border border-dashed border-line bg-surface p-16 text-center">
            <p className="text-2xl font-medium tracking-[-0.03em] text-ink">
              Your cart is empty
            </p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
              Looks like you haven&apos;t added anything yet. Explore the shop
              to find something premium.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center justify-center rounded-xl2 bg-forest px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </section>

      <section className="section-space border-t border-line bg-surface/60">
        <div className="shell space-y-8">
          <h2 className="section-title">You might also like</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {suggestions.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
