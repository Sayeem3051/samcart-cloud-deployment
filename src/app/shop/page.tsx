import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShopExperience } from "@/components/shop/ShopExperience";
import { categories } from "@/lib/products";
import { fetchAllProducts } from "@/lib/catalog/server";
// Brands and price bounds are computed from the fetched catalog.

export const metadata = {
  title: "Shop | SamCart",
};

export default async function ShopPage() {
  const allProducts = await fetchAllProducts();
  const brands = Array.from(new Set(allProducts.map((p) => p.brand))).sort();
  const prices = allProducts.map((p) => p.price);
  const priceBounds = prices.length
    ? { min: Math.min(...prices), max: Math.max(...prices) }
    : { min: 0, max: 0 };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <div className="shell pt-6">
        <p className="eyebrow">Full Catalog</p>
        <h1 className="section-title mt-3">Shop the collection</h1>
        <p className="body-copy mt-3 max-w-2xl text-muted">
          Browse premium objects across every category with fast filtering,
          smart search, and clear sorting.
        </p>
      </div>
      <ShopExperience
        products={allProducts}
        categories={categories}
        brands={brands}
        priceBounds={priceBounds}
      />
      <Footer />
    </main>
  );
}
