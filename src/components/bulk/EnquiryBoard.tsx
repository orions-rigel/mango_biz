"use client";

import { useMemo, useState } from "react";
import { MessageCircle, RotateCcw } from "lucide-react";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { enquiryStatuses, type Enquiry, type EnquirySegment, type EnquiryStatus } from "@/content/enquiries";
import { site } from "@/content/site";
import { formatKg } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";

type FilterValue = EnquirySegment | "all";
const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Retail", label: "Retail" },
  { value: "Wholesale", label: "Wholesale" },
];

const statusTone: Record<EnquiryStatus, string> = {
  New: "border-gold/70 bg-gold-soft",
  Quoted: "border-line-strong bg-white",
  Confirmed: "border-leaf/40 bg-leaf-soft",
};

type EnquiryBoardProps = {
  enquiries: Enquiry[];
  onStatusChange: (id: string, status: EnquiryStatus) => void;
  onReset: () => void;
};

function replyLink(e: Enquiry) {
  return whatsappLink(
    `Hello ${e.customer}, thank you for your ${site.name} enquiry for ${formatKg(e.quantityKg)} of ${e.variety}. We'd be happy to share a quotation.`,
  );
}

export function EnquiryBoard({ enquiries, onStatusChange, onReset }: EnquiryBoardProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const rows = useMemo(
    () => (filter === "all" ? enquiries : enquiries.filter((e) => e.segment === filter)),
    [enquiries, filter],
  );
  const totalKg = rows.reduce((sum, e) => sum + e.quantityKg, 0);

  return (
    <section id="enquiry-board" aria-labelledby="board-heading" className="section-y scroll-mt-20 bg-cream">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="board-heading"
            eyebrow={site.demoLabel}
            title="Website Enquiry Management (Demo)"
            intro="Pre-loaded with sample retail and wholesale submissions for testing enquiry triage, filtering, and WhatsApp follow-ups."
          />
          <dl className="flex gap-3" aria-live="polite">
            <div className="card-surface min-w-[8rem] px-5 py-4">
              <dt className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Submissions</dt>
              <dd className="mt-1 font-display text-[1.6rem] font-bold leading-none text-forest">{rows.length}</dd>
            </div>
            <div className="card-surface min-w-[8rem] px-5 py-4">
              <dt className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Total Volume</dt>
              <dd className="mt-1 font-display text-[1.6rem] font-bold leading-none text-forest">{formatKg(totalKg)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
          <ChipGroup label="Filter enquiries by buyer type" options={filters} value={filter} onChange={setFilter} />
          <button type="button" onClick={onReset} className="btn btn-outline btn-sm">
            <RotateCcw aria-hidden="true" className="size-4" />
            Reset Sample Data
          </button>
        </div>

        <div className="mt-5 overflow-hidden lg:rounded-[var(--radius-md)] lg:border lg:border-line lg:bg-white lg:shadow-soft">
          <table className="w-full border-collapse text-left text-[0.9rem] max-lg:block">
            <caption className="sr-only">Website enquiries</caption>
            <thead className="bg-cream-light max-lg:sr-only">
              <tr>
                {["Customer", "Requirement", "Quantity", "Segment", "Status", "Follow-up"].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="border-b border-line px-5 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-lg:grid max-lg:gap-3 md:max-lg:grid-cols-2">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-ink-muted">
                    No {filter === "all" ? "" : filter.toLowerCase()} enquiries yet.
                  </td>
                </tr>
              )}
              {rows.map((e) => (
                <tr
                  key={e.id}
                  className="transition-colors lg:border-b lg:border-line lg:last:border-0 lg:hover:bg-cream-light/70 max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-4 max-lg:gap-y-3 max-lg:rounded-[var(--radius-md)] max-lg:border max-lg:border-line max-lg:bg-white max-lg:p-5 max-lg:shadow-soft"
                >
                  <td className="px-5 py-4 align-top max-lg:col-span-2 max-lg:p-0">
                    <strong className="block text-[0.98rem] text-forest">{e.customer}</strong>
                    <span className="block text-[0.78rem] text-ink-muted">
                      {e.city} · {e.source}
                    </span>
                    <small className="mt-1 block text-[0.8rem] text-ink-2">{e.notes}</small>
                  </td>
                  <td className="px-5 py-4 max-lg:p-0">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted lg:hidden">
                      Requirement
                    </span>
                    {e.variety}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 max-lg:p-0">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted lg:hidden">
                      Quantity
                    </span>
                    <strong>{formatKg(e.quantityKg)}</strong>
                  </td>
                  <td className="px-5 py-4 max-lg:p-0">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted lg:hidden">
                      Segment
                    </span>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[0.74rem] font-bold ${
                        e.segment === "Wholesale" ? "bg-gold-soft text-forest ring-1 ring-gold/60" : "bg-leaf-soft text-forest"
                      }`}
                    >
                      {e.segment}
                    </span>
                  </td>
                  <td className="px-5 py-4 max-lg:p-0">
                    <label htmlFor={`status-${e.id}`} className="block text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted lg:sr-only">
                      Status<span className="sr-only"> for {e.customer}</span>
                    </label>
                    <select
                      id={`status-${e.id}`}
                      value={e.status}
                      onChange={(ev) => onStatusChange(e.id, ev.target.value as EnquiryStatus)}
                      className={`field-control min-h-[2.3rem] w-auto py-1.5 pl-3 text-[0.84rem] font-semibold ${statusTone[e.status]}`}
                    >
                      {enquiryStatuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-4 max-lg:col-span-2 max-lg:p-0">
                    <LinkButton
                      href={replyLink(e)}
                      variant="gold"
                      size="sm"
                      icon={<MessageCircle aria-hidden="true" className="size-4" />}
                      aria-label={`Reply to ${e.customer} on WhatsApp`}
                      className="max-lg:w-full"
                    >
                      WhatsApp Reply
                    </LinkButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[0.8rem] text-ink-muted">
          Sample fictional submissions are stored locally in your browser. Changes persist across reloads until you
          reset.
        </p>
      </div>
    </section>
  );
}
