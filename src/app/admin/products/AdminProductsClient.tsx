"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminToast } from "@/components/admin/AdminToast";
import { fetchProductsFromApi } from "@/lib/catalog/fetch";
import type { Product } from "@/lib/products";

export default function AdminProductsClient() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [toast, setToast] = useState(false);

  const created = searchParams.get("created") === "1";

  useEffect(() => {
    let mounted = true;
    fetchProductsFromApi().then((list) => {
      if (mounted) setProducts(list);
    });

    if (created) {
      setToast(true);
      setTimeout(() => setToast(false), 2200);
    }

    return () => {
      mounted = false;
    };
  }, [created]);

  const adminProducts = useMemo(() => products, [products]);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Products">
        <AdminToast
          show={toast}
          title="Catalog updated"
          message="The product is now available across the storefront."
        />

        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
                Product management
              </h2>
              <p className="mt-2 text-sm text-muted">
                Catalog operations (API-backed scaffold).
              </p>
            </div>
            <Link
              href="/admin/products/new"
              className="rounded-xl2 bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Create product
            </Link>
          </div>

          <div className="overflow-hidden rounded-[1.25rem] border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas">
                <tr className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Brand</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {adminProducts.map((product) => (
                  <tr key={product.slug} className="border-t border-line">
                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        <p className="font-semibold text-ink">{product.title}</p>
                        <p className="font-mono text-xs text-muted">
                          {product.slug}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate">{product.category}</td>
                    <td className="px-5 py-4 text-slate">{product.brand}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate">
                        {product.availability}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-semibold text-ink">
                      ${product.price.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
