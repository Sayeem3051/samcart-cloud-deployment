import { storyBlocks } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

export function StorySection() {
  return (
    <section id="story" className="section-space">
      <div className="shell grid gap-6 xl:grid-cols-2">
        {storyBlocks.map((block, index) => (
          <Reveal key={block.title} delay={index * 0.15}>
            <article
              className={`h-full rounded-[1.8rem] border p-8 md:p-10 ${
                index === 0
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-surface"
              }`}
            >
              <p
                className={`text-xs uppercase tracking-[0.24em] ${index === 0 ? "text-white/60" : "text-muted"}`}
              >
                {block.eyebrow}
              </p>
              <h3
                className={`mt-8 max-w-xl text-4xl font-medium leading-tight tracking-[-0.05em] ${index === 0 ? "text-white" : "text-ink"}`}
              >
                {block.title}
              </h3>
              <p
                className={`mt-5 max-w-xl text-base leading-7 ${index === 0 ? "text-white/75" : "text-muted"}`}
              >
                {block.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
