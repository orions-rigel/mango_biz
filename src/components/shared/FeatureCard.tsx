import { Leaf, MapPinned, Scale, ShieldCheck, Sun, Sunrise, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  leaf: Leaf,
  sun: Sun,
  scale: Scale,
  shield: ShieldCheck,
  map: MapPinned,
  sunrise: Sunrise,
};

type FeatureCardProps = { icon: keyof typeof icons; title: string; body: string };

/** Icon + title + copy, used for values (About) and guarantees (Farming). */
export function FeatureCard({ icon, title, body }: FeatureCardProps) {
  const Icon = icons[icon] ?? Leaf;
  return (
    <article className="h-full rounded-[var(--radius-md)] border border-line bg-white/75 p-7 shadow-soft backdrop-blur-sm transition-transform duration-300 ease-[var(--ease-premium)] hover:-translate-y-1">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-gold-soft text-forest ring-1 ring-gold/60">
        <Icon aria-hidden="true" className="size-[1.35rem]" strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 text-[1.3rem]">{title}</h3>
      <p className="mt-2.5 text-[0.95rem] text-ink-2">{body}</p>
    </article>
  );
}
