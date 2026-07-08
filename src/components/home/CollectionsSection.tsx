import Link from "next/link";
import { categories } from "@/lib/products";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { HoverLift } from "@/components/motion/HoverLift";

export function CollectionsSection() {
  const featured = categories.slice(0, 3);

  return (
    <section id="collections" className="section-space">
      <div className="shell space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="Curated Collections"
            title="Merchandising designed with editorial rhythm, not marketplace clutter."
            description="SamCart’s collection system highlights premium product groups through mixed-width storytelling modules and image-led navigation."
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
          {featured.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.1}>
              <HoverLift>
                <Link
                  href={`/category/${category.slug}`}
                  className={`block rounded-[1.6rem] border border-line p-8 shadow-card transition-colors ${
                    index === 0
                      ? "bg-ink text-white"
                      : "bg-surface dark:bg-surface-2"
                  }`}
                >
                  <p
                    className={`text-sm uppercase tracking-[0.22em] ${index === 0 ? "text-white/65" : "text-muted"} ${
                      index !== 0 ? "dark:text-[rgba(244,246,251,0.55)]" : ""
                    }`}
                  >
                    Collection {index + 1}
                  </p>
                  <h3
                    className={`mt-8 text-3xl font-medium tracking-[-0.04em] ${index === 0 ? "text-white" : "text-ink"} ${
                      index !== 0 ? "dark:text-ink" : ""
                    }`}
                  >
                    {category.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-sm text-sm leading-6 ${index === 0 ? "text-white/72" : "text-muted"} ${
                      index !== 0 ? "dark:text-slate" : ""
                    }`}
                  >
                    {category.description}
                  </p>
                  <span
                    className={`mt-10 inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      index === 0
                        ? "border-white/20 text-white hover:border-white/35"
                        : "border-line text-slate hover:border-forest hover:text-forest dark:text-slate dark:border-[rgba(255,255,255,0.12)]"
                    }`}
                  >
                    View collection
                  </span>
                </Link>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
