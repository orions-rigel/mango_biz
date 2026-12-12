import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { MangoCatalogue, MangoCatalogueWithParams } from "@/components/mangoes/MangoCatalogue";
import { PriceEstimator } from "@/components/mangoes/PriceEstimator";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: pages.mangoes.title,
  description: pages.mangoes.metaDescription,
};

export default function MangoesPage() {
  return (
    <>
      <PageBanner intro={pages.mangoes} />
      <Suspense fallback={<MangoCatalogue />}>
        <MangoCatalogueWithParams />
      </Suspense>
      <PriceEstimator />
    </>
  );
}
