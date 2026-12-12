import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { stats } from "@/content/home";
import { site } from "@/content/site";

export function StatsSection() {
  return (
    <section aria-labelledby="stats-heading" className="section-y">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            id="stats-heading"
            align="center"
            eyebrow={site.location.full}
            title={`Rooted in ${site.acres} Acres of Living Orchard`}
            intro="Eighteen years of patient tree care, traditional harvesting, and direct-from-orchard freshness."
          />
        </Reveal>
        <dl className="mt-[clamp(2.25rem,4vw,3.25rem)] grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="card-surface flex flex-col px-4 py-6 text-center sm:px-6 sm:py-7">
              <dt className="order-2 mt-2 text-[0.92rem] font-bold text-leaf sm:text-base">{stat.label}</dt>
              <dd className="order-1 font-display text-[clamp(2rem,3.8vw,2.9rem)] font-bold leading-none text-forest">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dd className="order-3 mt-1.5 text-[0.8rem] text-ink-muted sm:text-[0.85rem]">{stat.detail}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
