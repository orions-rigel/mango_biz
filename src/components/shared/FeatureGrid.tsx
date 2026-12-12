import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

type FeatureGridProps = {
  id: string;
  eyebrow: string;
  title: string;
  items: readonly { icon: Parameters<typeof FeatureCard>[0]["icon"]; title: string; body: string }[];
  footer?: ReactNode;
};

/** Meadow-tinted band of three feature cards (values, guarantees). */
export function FeatureGrid({ id, eyebrow, title, items, footer }: FeatureGridProps) {
  return (
    <section aria-labelledby={id} className="bg-meadow section-y border-y border-line">
      <div className="container-site">
        <Reveal>
          <SectionHeader id={id} align="center" eyebrow={eyebrow} title={title} />
        </Reveal>
        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1} className="h-full">
              <FeatureCard icon={item.icon} title={item.title} body={item.body} />
            </Reveal>
          ))}
        </div>
        {footer}
      </div>
    </section>
  );
}
