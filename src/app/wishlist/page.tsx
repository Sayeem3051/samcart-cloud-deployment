"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useWishlist } from "@/lib/wishlist/wishlist-context";
import type { Product } from "@/lib/products";
import { fetchProductsFromApi } from "@/lib/catalog/fetch";
import { ProductCard } from "@/components/ui/ProductCard";

export default function WishlistPage() {
  const { items, clear } = useWishlist();
  const [catalog, setCatalog] = useState<Product[]>([]);

  const suggested = useMemo(() => catalog.slice(0, 4), [catalog]);

  useEffect(() => {
    let mounted = true;
    fetchProductsFromApi()
      .then((products) => {
        if (mounted) setCatalog(products);
      })
      .catch(() => {
        if (mounted) setCatalog([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />

      <section className="shell py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Saved</p>
            <h1 className="section-title mt-3">Wishlist</h1>
            <p className="body-copy mt-3 max-w-2xl text-muted">
              Components you&apos;ve saved for later — persisted on this device.
            </p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clear}
              className="rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
            >
              Clear all
            </button>
          )}
        </div>

        {items.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => {
              const product = catalog.find((p) => p.slug === item.slug);
              if (!product) return null;
              return <ProductCard key={product.slug} product={product} />;
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-[1.75rem] border border-dashed border-line bg-surface p-16 text-center">
            <p className="text-2xl font-semibold tracking-[-0.03em] text-ink">
              Your wishlist is empty
            </p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
              Save components from the shop or product pages to build your next
              upgrade.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center justify-center rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Explore shop
            </Link>
          </div>
        )}
      </section>

      <section className="section-space border-t border-line bg-surface/60">
        <div className="shell space-y-8">
          <h2 className="section-title">Suggested components</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {suggested.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
