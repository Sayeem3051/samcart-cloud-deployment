import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { ProductFaq } from "@/components/product/ProductFaq";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Reveal } from "@/components/motion/Reveal";
import {
  fetchCatalogProductBySlug,
  fetchCatalogRelatedProducts,
} from "@/lib/catalog/catalog";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

// Catalog is mutable (admin can add products), so we render this page dynamically.
// This ensures newly added products are immediately available without rebuild.
export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchCatalogProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await fetchCatalogRelatedProducts(product);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          {
            label: product.category,
            href: `/category/${product.categorySlug}`,
          },
          { label: product.title },
        ]}
      />

      <section className="shell py-10">
        <div className="grid gap-12 xl:grid-cols-2">
          <ProductGallery images={product.gallery} title={product.title} />
          <PurchasePanel product={product} />
        </div>
      </section>

      <section className="section-space border-t border-line">
        <div className="shell grid gap-12 xl:grid-cols-[1fr_0.8fr]">
          <Reveal>
            <h2 className="section-title mb-6 text-2xl md:text-3xl">
              Specifications
            </h2>
            <ProductSpecs specs={product.specs} />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title mb-6 text-2xl md:text-3xl">
              Frequently Asked Questions
            </h2>
            <ProductFaq />
          </Reveal>
        </div>
      </section>

      <section className="section-space border-t border-line bg-surface/60">
        <div className="shell space-y-8">
          <Reveal>
            <h2 className="section-title">Customer reviews</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ReviewsSection
              rating={product.rating}
              reviewCount={product.reviewCount}
            />
          </Reveal>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section-space">
          <div className="shell space-y-8">
            <Reveal>
              <h2 className="section-title">You may also like</h2>
            </Reveal>
            <RelatedProducts products={relatedProducts} />
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
