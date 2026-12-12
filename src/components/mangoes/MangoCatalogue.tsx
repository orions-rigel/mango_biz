"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { VarietyCard } from "@/components/shared/VarietyCard";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { DemoNote } from "@/components/ui/DemoNote";
import { site } from "@/content/site";
import { findVariety, varieties, varietyFilters, type Variety, type VarietyFilter } from "@/content/varieties";

type FilterValue = VarietyFilter | "all";

/** Reads ?variety= so links like /mangoes?variety=alphonso focus that card. */
export function MangoCatalogueWithParams() {
  const params = useSearchParams();
  return <MangoCatalogue target={findVariety(params.get("variety"))} />;
}

/** Server-renderable catalogue; also used as the Suspense fallback. */
export function MangoCatalogue({ target }: { target?: Variety }) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [highlight, setHighlight] = useState<string | null>(null);

  // Arriving from a ?variety= link (footer, etc.): reveal and briefly ring that card.
  useEffect(() => {
    if (!target) return;
    setFilter("all");
    setHighlight(target.slug);
    const scroll = window.setTimeout(() => {
      document.getElementById(target.slug)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
    const clear = window.setTimeout(() => setHighlight(null), 2600);
    return () => {
      window.clearTimeout(scroll);
      window.clearTimeout(clear);
    };
  }, [target]);

  const visible = useMemo(
    () => (filter === "all" ? varieties : varieties.filter((v) => v.filters.includes(filter))),
    [filter],
  );

  return (
    <section aria-label="Mango catalogue" className="section-y">
      <div className="container-site">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <ChipGroup label="Filter mango varieties" options={varietyFilters} value={filter} onChange={setFilter} />
          <DemoNote>{site.priceDisclaimer}</DemoNote>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {varieties.length} varieties
        </p>

        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((v) => (
              <motion.div
                key={v.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <VarietyCard
                  variety={v}
                  detailed
                  highlighted={highlight === v.slug}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
