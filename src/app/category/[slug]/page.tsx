import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/ui/ProductCard";
import { categories, getCategoryBySlug } from "@/lib/products";
import { fetchCatalogProductsByCategorySlug } from "@/lib/catalog/catalog";
import { Reveal } from "@/components/motion/Reveal";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

// Catalog is mutable (admin can add products), so we render this page dynamically.
export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = await fetchCatalogProductsByCategorySlug(
    category.slug,
  );
  const relatedCategories = categories
    .filter((item) => item.slug !== category.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: category.title },
        ]}
      />

      <section className="shell mt-6 overflow-hidden rounded-[2rem] border border-line shadow-soft">
        <div className="relative h-[320px] w-full md:h-[380px]">
          <Image
            src={category.image}
            alt={category.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white md:p-12">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">
              Category
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-medium tracking-[-0.05em] md:text-5xl">
              {category.title}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/80 md:text-base">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="shell space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">
              {categoryProducts.length} products
            </p>
            <Link
              href="/shop"
              className="text-sm font-medium text-forest hover:underline"
            >
              View all filters
            </Link>
          </div>

          {categoryProducts.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {categoryProducts.map((product, index) => (
                <Reveal
                  key={product.slug}
                  delay={index * 0.06}
                  y={20}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-line bg-surface p-16 text-center">
              <p className="text-lg font-medium text-ink">
                No products in this category yet
              </p>
              <p className="mt-2 text-sm text-muted">
                Check back soon or browse the full shop.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section-space border-t border-line bg-surface/60">
        <div className="shell space-y-8">
          <h2 className="section-title">Explore related categories</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedCategories.map((related, index) => (
              <Reveal key={related.slug} delay={index * 0.1}>
                <Link
                  href={`/category/${related.slug}`}
                  className="group block overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card transition-transform hover:-translate-y-1"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-lg font-medium tracking-[-0.03em] text-ink">
                      {related.title}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {related.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
