"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { LinkButton } from "@/components/ui/LinkButton";
import { quantityPresets } from "@/content/enquiries";
import { site } from "@/content/site";
import { BOX_SIZE_KG, varieties } from "@/content/varieties";
import { formatKg, formatRate, formatRupees } from "@/lib/format";
import { boxCount, estimateTotal, sanitiseKg } from "@/lib/pricing";
import { whatsappLink } from "@/lib/whatsapp";

const presetOptions = quantityPresets.estimator.map((kg) => ({ value: kg, label: `${kg} kg` }));

export function PriceEstimator() {
  const uid = useId();
  const [slug, setSlug] = useState(varieties[0].slug);
  const [kg, setKg] = useState(BOX_SIZE_KG);
  const variety = varieties.find((v) => v.slug === slug) ?? varieties[0];
  const total = estimateTotal(variety.pricePerKg, kg);
  const boxes = boxCount(kg);

  const orderMessage = `Hello ${site.name}! I'd like to order ${formatKg(kg)} of ${variety.name} (${formatRate(
    variety.pricePerKg,
  )}). Estimated total: ${formatRupees(total)}.`;

  return (
    <section aria-labelledby="estimator-heading" className="section-y bg-cream" id="estimator">
      <div className="container-site">
        <div className="card-surface grid overflow-hidden lg:grid-cols-[1.35fr_1fr]">
          <div className="p-6 sm:p-9">
            <p className="eyebrow">{site.tagline}</p>
            <h2 id="estimator-heading" className="mt-2.5 text-[clamp(1.7rem,2.8vw,2.2rem)]">
              Quick Box &amp; Price Estimator
            </h2>
            <p className="mt-3 text-ink-2">
              Plan a family box or wholesale estimate and jump straight into your bulk order or WhatsApp message.
            </p>

            <div className="mt-7 grid gap-5">
              <div>
                <label htmlFor={`${uid}-variety`} className="field-label">
                  Select Mango Variety
                </label>
                <select
                  id={`${uid}-variety`}
                  className="field-control"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                >
                  {varieties.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name} ({formatRate(v.pricePerKg)})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${uid}-qty`} className="field-label">
                  Quantity (kg)
                </label>
                <input
                  id={`${uid}-qty`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  className="field-control"
                  value={kg === 0 ? "" : kg}
                  onChange={(e) => setKg(sanitiseKg(e.target.valueAsNumber))}
                />
                <ChipGroup
                  className="mt-3"
                  label="Quantity presets"
                  options={presetOptions}
                  value={kg}
                  onChange={setKg}
                  tone="gold"
                  size="sm"
                />
              </div>
            </div>
          </div>

          <div
            className="relative flex flex-col justify-center gap-1 border-t border-line bg-gradient-to-br from-gold-soft via-cream to-[#fff1cc] p-6 sm:p-9 lg:border-l lg:border-t-0"
            aria-live="polite"
          >
            <p className="text-[0.76rem] font-bold uppercase tracking-[0.13em] text-leaf">{variety.name}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={total}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-1 font-display text-[clamp(2.6rem,5vw,3.4rem)] font-bold leading-none text-forest"
              >
                {formatRupees(total)}
              </motion.p>
            </AnimatePresence>
            <p className="mt-2 text-[0.9rem] text-ink-muted">Estimated Demo Total</p>
            <p className="mt-3 text-[0.95rem] font-semibold text-forest">
              {formatKg(kg)} · ~{boxes} × {BOX_SIZE_KG} kg {boxes === 1 ? "box" : "boxes"} (
              {formatRate(variety.pricePerKg)})
            </p>
            <div className="mt-6 grid gap-2.5">
              <LinkButton href={`/bulk-orders?variety=${variety.shortName}&qty=${kg}#enquiry-form`} variant="gold">
                Use in Bulk Enquiry Form
              </LinkButton>
              <LinkButton
                href={whatsappLink(orderMessage)}
                variant="outline-light"
                icon={<MessageCircle aria-hidden="true" className="size-4" />}
              >
                Order This via WhatsApp
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
