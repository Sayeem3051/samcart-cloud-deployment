import type { Product } from "@/lib/products";

export async function fetchProductsFromApi(): Promise<Product[]> {
  const res = await fetch("/api/admin/products", { cache: "no-store" });
  if (!res.ok) return [];
  const data = (await res.json()) as { products: Product[] };
  return data.products;
}
