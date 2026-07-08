import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Float } from "@/components/motion/Float";

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-hero-glow">
      <div className="shell grid items-center gap-12 py-16 md:py-24 xl:grid-cols-[1.05fr_0.95fr] xl:py-28">
        <div className="space-y-8">
          <Reveal className="space-y-5">
            <p className="eyebrow">Premium Commerce System</p>
            <h1 className="display-title max-w-3xl">
              A flagship retail experience built for modern products and
              fast-moving brands.
            </h1>
            <p className="body-copy max-w-2xl text-muted">
              SamCart blends editorial storytelling, conversion-ready
              merchandising, and premium product presentation into a storefront
              designed to feel calm, immediate, and memorable.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-4">
            <Button href="#collections">Shop the Collection</Button>
            <Button href="#story" variant="secondary">
              Explore the Brand Story
            </Button>
          </Reveal>
          <Reveal
            delay={0.2}
            className="grid gap-5 border-t border-line pt-6 sm:grid-cols-3"
          >
            <div>
              <p className="text-2xl font-medium tracking-[-0.04em] text-ink">
                Premium-first
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Product-led layout language with clear hierarchy and elegant
                spacing.
              </p>
            </div>
            <div>
              <p className="text-2xl font-medium tracking-[-0.04em] text-ink">
                Fast discovery
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Structured browsing patterns designed for quick decisions and
                low friction.
              </p>
            </div>
            <div>
              <p className="text-2xl font-medium tracking-[-0.04em] text-ink">
                Enterprise-ready
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                A polished interface foundation prepared for scalable production
                architecture.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={0.15}
          y={32}
          className="grid gap-5 sm:grid-cols-[0.7fr_1fr]"
        >
          <div className="flex flex-col justify-between gap-5">
            <Float duration={7} distance={8}>
              <div className="rounded-[1.5rem] border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur">
                <p className="text-sm text-muted">Featured Capsule</p>
                <p className="mt-3 text-2xl font-medium tracking-[-0.04em] text-ink">
                  Objects engineered for refined daily use.
                </p>
              </div>
            </Float>
            <div className="relative min-h-[220px] overflow-hidden rounded-[1.5rem] bg-[#efe9dd]">
              <Image
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
                alt="Premium product lifestyle"
                fill
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
          <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-white/80 bg-[#e9ece8] shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80"
              alt="Featured premium product"
              fill
              className="object-cover transition duration-700 hover:scale-105"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/45 to-transparent p-8 text-white">
              <p className="text-sm uppercase tracking-[0.22em] text-white/80">
                New Season
              </p>
              <p className="mt-3 max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em]">
                Curated essentials shaped with a quieter luxury sensibility.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
