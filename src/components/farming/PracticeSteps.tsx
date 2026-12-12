import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { practiceSteps } from "@/content/farming";

export function PracticeSteps() {
  return (
    <section aria-labelledby="steps-heading" className="section-y">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            id="steps-heading"
            eyebrow="Grown With Care · Harvested With Love"
            title="Six Stages of Orchard Stewardship"
            intro="Following the natural calendar of Andhra Pradesh rather than forcing unnatural yields."
          />
        </Reveal>
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {practiceSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={(i % 3) * 0.08} className="list-none">
              <article className="card-surface group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-gold font-display text-lg font-bold text-forest-deep shadow-gold"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="inline-flex items-center gap-1.5 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-leaf">
                    <CalendarDays aria-hidden="true" className="size-3.5" />
                    {step.season}
                  </p>
                  <h3 className="mt-2.5 text-[1.22rem]">
                    <span className="sr-only">Stage {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] text-ink-2">{step.description}</p>
                  <p className="mt-4 border-t border-line pt-4 text-[0.86rem] italic text-ink-muted">{step.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
