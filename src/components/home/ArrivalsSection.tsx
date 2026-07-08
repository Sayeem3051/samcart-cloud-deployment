import { fetchCatalogNewArrivals } from "@/lib/catalog/catalog";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export async function ArrivalsSection() {
  const newArrivals = await fetchCatalogNewArrivals(4);

  return (
    <section className="section-space border-y border-line bg-surface/65">
      <div className="shell space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="New Arrivals"
            title="Premium components, presented with speed and clarity."
            description="A first-pass storefront grid built to highlight product imagery, essential specs, and immediate purchase intent."
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {newArrivals.map((product, index) => (
            <Reveal
              key={product.slug}
              delay={index * 0.08}
              y={20}
              className="h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
