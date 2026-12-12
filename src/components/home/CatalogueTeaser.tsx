import { Reveal } from "@/components/motion/Reveal";
import { VarietyCard } from "@/components/shared/VarietyCard";
import { DemoNote } from "@/components/ui/DemoNote";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/content/site";
import { varieties } from "@/content/varieties";

export function CatalogueTeaser() {
  return (
    <section aria-labelledby="catalogue-heading" className="section-y">
      <div className="container-site">
        <Reveal className="mb-9 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="catalogue-heading"
            eyebrow="Seasonal Harvest Catalogue"
            title="Four Signature Mango Varieties"
            intro="From silky fibreless Banganapalli to regal Himayat and saffron-rich Alphonso, harvested fresh from April to June."
          />
          <LinkButton href="/mangoes" variant="outline" className="self-start lg:self-auto">
            View Full Catalogue &amp; Box Estimator
          </LinkButton>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {varieties.map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.08} className="h-full">
              <VarietyCard variety={v} />
            </Reveal>
          ))}
        </div>
        <div className="mt-7 flex justify-center">
          <DemoNote>{site.priceDisclaimer}</DemoNote>
        </div>
      </div>
    </section>
  );
}
