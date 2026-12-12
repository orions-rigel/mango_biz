import Link from "next/link";
import { Clock, Phone } from "lucide-react";
import { site } from "@/content/site";
import { BOX_SIZE_KG, varieties } from "@/content/varieties";
import { formatRate, formatRupees } from "@/lib/format";

export function RateSidebar() {
  return (
    <aside aria-labelledby="rates-heading" className="flex flex-col gap-5 lg:sticky lg:top-28">
      <div className="card-surface p-6 sm:p-7">
        <p className="eyebrow">{site.location.full}</p>
        <h2 id="rates-heading" className="mt-2.5 text-[1.35rem]">
          Reference Rates
        </h2>
        <p className="mt-1.5 text-[0.84rem] text-ink-muted">{site.priceDisclaimer}</p>
        <ul className="mt-5 divide-y divide-line">
          {varieties.map((v) => (
            <li key={v.slug} className="flex items-baseline justify-between gap-3 py-3">
              <span>
                <Link href={`/mangoes?variety=${v.slug}`} className="font-semibold text-ink hover:text-forest hover:underline">
                  {v.name}
                </Link>
                <span className="block text-[0.78rem] text-ink-muted">
                  {BOX_SIZE_KG} kg box · {formatRupees(v.pricePerKg * BOX_SIZE_KG)}
                </span>
              </span>
              <strong className="whitespace-nowrap font-display text-[1.1rem] text-forest">
                {formatRate(v.pricePerKg)}
              </strong>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[var(--radius-md)] border border-gold/60 bg-gold-soft p-6">
        <p className="flex items-center gap-2 text-[0.92rem] font-semibold text-forest">
          <Clock aria-hidden="true" className="size-4" /> Working hours: {site.hours}
        </p>
        <p className="mt-2 text-[0.88rem] text-ink-2">
          Prefer to talk? Call the orchard desk on{" "}
          <a href={site.phone.href} className="inline-flex items-center gap-1 font-bold text-forest underline-offset-4 hover:underline">
            <Phone aria-hidden="true" className="size-3.5" />
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    </aside>
  );
}
