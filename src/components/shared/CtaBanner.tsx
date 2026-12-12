import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";

type CtaBannerProps = {
  eyebrow: string;
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

/** Soft meadow-tinted call-to-action band used near the foot of pages. */
export function CtaBanner({ eyebrow, title, body, primary, secondary }: CtaBannerProps) {
  return (
    <section aria-labelledby="cta-heading" className="bg-meadow section-y border-y border-line">
      <Reveal className="container-site flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[40rem]">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="cta-heading" className="mt-2.5 text-[clamp(1.75rem,3vw,2.45rem)]">
            {title}
          </h2>
          <p className="mt-3.5 text-ink-2">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <LinkButton href={primary.href} variant="gold">
            {primary.label}
          </LinkButton>
          <LinkButton href={secondary.href} variant="outline-light">
            {secondary.label}
          </LinkButton>
        </div>
      </Reveal>
    </section>
  );
}
