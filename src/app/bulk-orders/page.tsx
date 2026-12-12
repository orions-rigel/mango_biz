import type { Metadata } from "next";
import { Suspense } from "react";
import { BulkDesk, BulkDeskWithParams } from "@/components/bulk/BulkDesk";
import { PageBanner } from "@/components/layout/PageBanner";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: pages.bulk.title,
  description: pages.bulk.metaDescription,
};

export default function BulkOrdersPage() {
  return (
    <>
      <PageBanner intro={pages.bulk} />
      <Suspense fallback={<BulkDesk />}>
        <BulkDeskWithParams />
      </Suspense>
    </>
  );
}
