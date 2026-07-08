import type { Product } from "@/lib/products";
import { getRequestOrigin } from "@/lib/site-url";

export async function fetchAllProducts(): Promise<Product[]> {
  const origin = await getRequestOrigin();
  const res = await fetch(`${origin}/api/admin/products`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { products: Product[] };
  return data.products;
}
