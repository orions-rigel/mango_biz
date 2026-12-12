"use client";

import { useSearchParams } from "next/navigation";
import { useEnquiries } from "@/lib/useEnquiries";
import { EnquiryBoard } from "./EnquiryBoard";
import { EnquiryForm } from "./EnquiryForm";
import { RateSidebar } from "./RateSidebar";

/** Reads ?variety=&qty= (from cards and the estimator) to pre-fill the form. */
export function BulkDeskWithParams() {
  const params = useSearchParams();
  const qty = Number(params.get("qty"));
  return <BulkDesk initialVariety={params.get("variety")} initialQty={Number.isFinite(qty) ? qty : null} />;
}

/** Enquiry form + rate sidebar + demo board, sharing one enquiry store. */
export function BulkDesk({ initialVariety, initialQty }: { initialVariety?: string | null; initialQty?: number | null }) {
  const { enquiries, add, setStatus, reset } = useEnquiries();

  return (
    <>
      <section aria-label="Order enquiry" className="section-y">
        <div className="container-site grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <EnquiryForm initialVariety={initialVariety} initialQty={initialQty} onSubmit={add} />
          <RateSidebar />
        </div>
      </section>
      <EnquiryBoard enquiries={enquiries} onStatusChange={setStatus} onReset={reset} />
    </>
  );
}
