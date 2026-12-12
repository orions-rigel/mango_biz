import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { HarvestReels } from "@/components/orchards/HarvestReels";
import { OrchardGallery } from "@/components/orchards/OrchardGallery";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: pages.orchards.title,
  description: pages.orchards.metaDescription,
};

export default function OrchardsPage() {
  return (
    <>
      <PageBanner intro={pages.orchards} />
      <OrchardGallery />
      <HarvestReels />
      <CtaBanner
        eyebrow="Plan an Orchard Visit"
        title="See the Groves for Yourself This Harvest Season"
        body="Orchard walks are arranged on request during April – June. Call ahead or message the orchard desk to book a morning slot."
        primary={{ label: "Contact Orchard Desk", href: "/contact" }}
        secondary={{ label: "How Our Mangoes Grow", href: "/farming-practices" }}
      />
    </>
  );
}
