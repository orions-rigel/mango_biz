import { Reveal } from "@/components/motion/Reveal";
import { DemoNote } from "@/components/ui/DemoNote";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { farmProfile } from "@/content/about";
import { site } from "@/content/site";

export function FarmProfile() {
  return (
    <section aria-labelledby="profile-heading" className="section-y bg-cream">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            id="profile-heading"
            eyebrow={site.name}
            title="Farm Profile"
            intro={`Key agricultural specifications and seasonal harvest profile of ${site.name}.`}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {farmProfile.map((item) => (
              <div
                key={item.label}
                className="card-surface flex flex-col gap-1.5 px-5 py-5 transition-colors duration-300 hover:border-gold/70"
              >
                <dt className="text-[0.72rem] font-bold uppercase tracking-[0.11em] text-ink-muted">{item.label}</dt>
                <dd className="font-display text-[1.12rem] font-semibold leading-snug text-forest">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <DemoNote className="mt-6">All information above is invented for demonstration.</DemoNote>
      </div>
    </section>
  );
}
