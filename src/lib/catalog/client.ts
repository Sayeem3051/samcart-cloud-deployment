import type { Product } from "@/lib/products";

export async function createProduct(product: Product) {
  const res = await fetch("/api/admin/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? "Failed to create product");
  }

  return res.json() as Promise<{ ok: true; product: Product }>;
}
