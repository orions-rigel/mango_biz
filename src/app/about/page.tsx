import type { Metadata } from "next";
import { FarmProfile } from "@/components/about/FarmProfile";
import { Milestones } from "@/components/about/Milestones";
import { StorySection } from "@/components/about/StorySection";
import { PageBanner } from "@/components/layout/PageBanner";
import { FeatureGrid } from "@/components/shared/FeatureGrid";
import { pillars } from "@/content/about";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.about.title,
  description: pages.about.metaDescription,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner intro={pages.about} />
      <StorySection />
      <FarmProfile />
      <Milestones />
      <FeatureGrid id="pillars-heading" eyebrow={site.name} title="What Guides Every Harvest" items={pillars} />
    </>
  );
}
