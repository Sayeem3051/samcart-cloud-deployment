import type { Product } from "@/lib/products";
import { products as seedProducts } from "@/lib/products";
import { getRequestOrigin } from "@/lib/site-url";

/**
 * Single source of truth for the storefront catalog.
 *
 * Today: seed catalog + admin-created products (via API).
 * Later (AWS): swap implementation behind fetch to DynamoDB/RDS/etc.
 */
export async function fetchCatalogProducts(): Promise<Product[]> {
  // In Node (server components), fetch() requires an absolute URL.
  const origin = await getRequestOrigin();
  const res = await fetch(`${origin}/api/admin/products`, {
    cache: "no-store",
  });
  if (!res.ok) return seedProducts;

  const data = (await res.json()) as { products: Product[] };
  // API already merges seed + admin in its store; but we still fall back safely.
  return Array.isArray(data.products) && data.products.length
    ? data.products
    : seedProducts;
}

export async function fetchCatalogProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const all = await fetchCatalogProducts();
  return all.find((p) => p.slug === slug);
}

export async function fetchCatalogProductsByCategorySlug(
  categorySlug: string,
): Promise<Product[]> {
  const all = await fetchCatalogProducts();
  return all.filter((p) => p.categorySlug === categorySlug);
}

export async function fetchCatalogNewArrivals(limit = 4): Promise<Product[]> {
  const all = await fetchCatalogProducts();
  return all.filter((p) => p.isNewArrival).slice(0, limit);
}

export async function fetchCatalogRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  const all = await fetchCatalogProducts();
  return all
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.categorySlug === product.categorySlug || p.brand === product.brand),
    )
    .slice(0, limit);
}
