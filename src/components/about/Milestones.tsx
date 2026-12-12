import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { milestones } from "@/content/about";

/** Horizontal timeline on desktop, vertical rail on small screens. */
export function Milestones() {
  return (
    <section aria-labelledby="milestones-heading" className="section-y">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            id="milestones-heading"
            align="center"
            eyebrow="Grown With Care · Harvested With Love"
            title="Orchard Milestones"
          />
        </Reveal>
        <ol className="relative mt-12 grid gap-6 border-l-2 border-gold/60 pl-6 md:grid-cols-2 lg:grid-cols-4 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-10">
          {milestones.map((m, i) => (
            <Reveal as="li" key={m.year} delay={i * 0.1} className="relative list-none">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.05rem] top-7 size-4 rounded-full border-[3px] border-cream-light bg-gold ring-2 ring-forest lg:-top-[3.05rem] lg:left-7"
                />
                <article className="card-surface h-full p-6">
                  <p className="font-display text-[2rem] font-bold leading-none text-gold-warm">{m.year}</p>
                  <h3 className="mt-3 text-[1.18rem]">{m.title}</h3>
                  <p className="mt-2 text-[0.92rem] text-ink-2">{m.body}</p>
                </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
