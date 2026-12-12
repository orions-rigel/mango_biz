import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CareTeaser } from "@/components/home/CareTeaser";
import { CatalogueTeaser } from "@/components/home/CatalogueTeaser";
import { Hero } from "@/components/home/Hero";
import { StatsSection } from "@/components/home/StatsSection";
import { CtaBanner } from "@/components/shared/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <AboutTeaser />
      <CatalogueTeaser />
      <CareTeaser />
      <CtaBanner
        eyebrow="Retail Boxes & Wholesale Supply"
        title="Supplying Families, Grocers & Traders Across South India"
        body="Whether you need 5 kg gift boxes for home or 1,000 kg seasonal supermarket consignments, submit an enquiry or message our orchard desk directly."
        primary={{ label: "Request Bulk Quote", href: "/bulk-orders" }}
        secondary={{ label: "Contact Orchard Desk", href: "/contact" }}
      />
    </>
  );
}
