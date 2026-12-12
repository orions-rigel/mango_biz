import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FramedImage } from "@/components/shared/FramedImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { careChecklist } from "@/content/home";
import { images } from "@/content/images";

export function CareTeaser() {
  return (
    <section aria-labelledby="care-heading" className="section-y bg-cream">
      <div className="container-site grid items-center gap-[clamp(2rem,4.5vw,4rem)] lg:grid-cols-2">
        <Reveal className="lg:order-2">
          <FramedImage image={images.orchardPacking} sizes="(min-width: 1024px) 580px, 100vw" />
        </Reveal>
        <Reveal delay={0.1} className="lg:order-1">
          <p className="eyebrow">Traditional Orchard Management</p>
          <h2 id="care-heading" className="mt-2.5 text-[clamp(1.8rem,3vw,2.5rem)]">
            Grown With Care. Harvested With Love.
          </h2>
          <p className="mt-4 text-[1.02rem] text-ink-2">
            Every stage across our 3,200 mango trees follows patient seasonal rhythms — organic mulching, rainwater
            conservation, blossom stewardship, and morning hand-sorting.
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {careChecklist.map((line) => (
              <li key={line} className="flex gap-3 font-medium text-ink">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf-soft">
                  <Check aria-hidden="true" className="size-3.5 text-leaf" strokeWidth={3} />
                </span>
                {line}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/farming-practices" variant="primary">
              Explore Farming Practices
            </LinkButton>
            <LinkButton href="/orchards" variant="outline">
              Tour Our Orchards
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
