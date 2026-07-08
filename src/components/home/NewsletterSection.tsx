import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function NewsletterSection() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="shell">
        <Reveal>
          <div className="rounded-[2rem] border border-line bg-ink px-6 py-10 text-white shadow-soft md:px-10 md:py-14">
            <div className="grid gap-8 xl:grid-cols-[1fr_0.85fr] xl:items-end">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/60">
                  Newsletter
                </p>
                <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-0.05em] md:text-5xl">
                  Receive new arrivals, curated drops, and premium editorial
                  updates.
                </h2>
                <p className="max-w-xl text-base leading-7 text-white/72">
                  Join the SamCart list for launch alerts, collection previews,
                  and seasonal product stories.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="h-12 rounded-xl2 border border-white/15 bg-white/8 px-4 text-sm text-white outline-none placeholder:text-white/45 transition-colors focus:border-gold"
                />
                <Button>Subscribe</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
