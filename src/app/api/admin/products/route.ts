import { NextResponse } from "next/server";
import { addAdminProduct, getAllProducts } from "@/lib/catalog/store";
import type { Product } from "@/lib/products";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Product>;

  // Minimal validation (UI enforces the rest)
  if (
    !body.slug ||
    !body.title ||
    !body.brand ||
    !body.category ||
    !body.categorySlug
  ) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const product: Product = {
    slug: body.slug,
    title: body.title,
    brand: body.brand,
    category: body.category,
    categorySlug: body.categorySlug,
    price: Number(body.price ?? 0),
    compareAtPrice: body.compareAtPrice
      ? Number(body.compareAtPrice)
      : undefined,
    rating: Number(body.rating ?? 4.7),
    reviewCount: Number(body.reviewCount ?? 0),
    availability: (body.availability ?? "in-stock") as Product["availability"],
    isNewArrival: Boolean(body.isNewArrival),
    isBestSeller: Boolean(body.isBestSeller),
    image: String(body.image ?? ""),
    gallery: Array.isArray(body.gallery)
      ? body.gallery.map(String)
      : [String(body.image ?? "")],
    description: String(body.description ?? ""),
    specs: Array.isArray(body.specs)
      ? body.specs
          .filter((s) => typeof s === "object" && s !== null)
          .map((s) => {
            const spec = s as Record<string, unknown>;
            return {
              label: String(spec.label ?? ""),
              value: String(spec.value ?? ""),
            };
          })
      : [],
  };

  await addAdminProduct(product);
  return NextResponse.json({ ok: true, product });
}
