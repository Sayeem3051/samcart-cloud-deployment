import { testimonials } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function TestimonialsSection() {
  return (
    <section className="section-space border-t border-line">
      <div className="shell space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="Customer Confidence"
            title="Designed to feel credible from the first interaction."
            description="A premium storefront only works when every surface reinforces trust, clarity, and momentum."
          />
        </Reveal>
        <div className="grid gap-5 xl:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author} delay={index * 0.12}>
              <article className="h-full rounded-[1.6rem] border border-line bg-surface p-8 shadow-card">
                <p className="text-xl leading-8 tracking-[-0.02em] text-slate">
                  “{testimonial.quote}”
                </p>
                <div className="mt-8">
                  <p className="font-medium text-ink">{testimonial.author}</p>
                  <p className="text-sm text-muted">{testimonial.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
