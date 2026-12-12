import type { Metadata } from "next";
import { HarvestCalendar } from "@/components/farming/HarvestCalendar";
import { PracticeSteps } from "@/components/farming/PracticeSteps";
import { PageBanner } from "@/components/layout/PageBanner";
import { FeatureGrid } from "@/components/shared/FeatureGrid";
import { LinkButton } from "@/components/ui/LinkButton";
import { guarantees } from "@/content/farming";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.farming.title,
  description: pages.farming.metaDescription,
};

export default function FarmingPracticesPage() {
  return (
    <>
      <PageBanner intro={pages.farming} />
      <PracticeSteps />
      <HarvestCalendar />
      <FeatureGrid
        id="guarantees-heading"
        eyebrow={site.name}
        title="Our Orchard Guarantees"
        items={guarantees}
        footer={
          <div className="mt-11 flex flex-col justify-center gap-3 sm:flex-row">
            <LinkButton href="/mangoes" variant="gold">
              Explore Our Mangoes
            </LinkButton>
            <LinkButton href="/bulk-orders" variant="outline-light">
              Request Bulk Quote
            </LinkButton>
          </div>
        }
      />
    </>
  );
}
