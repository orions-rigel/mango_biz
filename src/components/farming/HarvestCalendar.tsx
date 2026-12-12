import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { harvestCalendar, harvestMonths, type HarvestLevel } from "@/content/farming";
import { site } from "@/content/site";

const levelStyles: Record<HarvestLevel, string> = {
  0: "bg-cream-light text-ink-muted border-dashed border-line-strong",
  1: "bg-leaf-soft text-forest border-transparent",
  2: "bg-gold-soft text-forest border-gold/50",
  3: "bg-gold text-forest-deep border-gold",
};

function LevelDots({ level }: { level: HarvestLevel }) {
  return (
    <span aria-hidden="true" className="flex gap-1">
      {[1, 2, 3].map((n) => (
        <span key={n} className={`size-1.5 rounded-full ${n <= level ? "bg-forest" : "bg-forest/15"}`} />
      ))}
    </span>
  );
}

/**
 * A real <table> on tablet/desktop that reflows into stacked cards on phones.
 */
export function HarvestCalendar() {
  return (
    <section aria-labelledby="calendar-heading" className="section-y bg-cream">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            id="calendar-heading"
            eyebrow={site.location.full}
            title="Seasonal Harvest Calendar (April – June)"
            intro="Plan your home boxes and retail sourcing around each variety's peak maturity weeks."
          />
        </Reveal>
        <Reveal delay={0.08} className="mt-10">
          <table className="card-surface w-full border-separate border-spacing-0 overflow-hidden max-md:block max-md:border-0 max-md:bg-transparent max-md:shadow-none">
            <caption className="sr-only">Harvest availability by variety and month</caption>
            <thead className="max-md:sr-only">
              <tr className="bg-cream-light text-left">
                <th scope="col" className="border-b border-line px-6 py-4 text-[0.74rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
                  Variety
                </th>
                {harvestMonths.map((m) => (
                  <th
                    key={m}
                    scope="col"
                    className="border-b border-line px-4 py-4 text-[0.74rem] font-bold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:grid max-md:gap-4">
              {harvestCalendar.map((row, r) => (
                <tr key={row.variety} className="max-md:grid max-md:rounded-[var(--radius-md)] max-md:border max-md:border-line max-md:bg-white max-md:shadow-soft max-md:grid-cols-3 max-md:gap-2 max-md:p-5">
                  <th
                    scope="row"
                    className={`px-6 py-5 text-left align-top font-normal max-md:col-span-3 max-md:p-0 max-md:pb-2 ${
                      r < harvestCalendar.length - 1 ? "md:border-b md:border-line" : ""
                    }`}
                  >
                    <span className="block font-display text-[1.12rem] font-semibold text-forest">{row.variety}</span>
                    <span className="mt-1 block text-[0.86rem] text-ink-2">{row.note}</span>
                  </th>
                  {row.months.map((cell, i) => (
                    <td
                      key={harvestMonths[i]}
                      className={`px-3 py-5 align-middle max-md:p-0 ${
                        r < harvestCalendar.length - 1 ? "md:border-b md:border-line" : ""
                      }`}
                    >
                      <span
                        className={`flex h-full min-h-[3.75rem] flex-col justify-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-2.5 ${levelStyles[cell.level]}`}
                      >
                        <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] opacity-75 md:hidden">
                          {harvestMonths[i]}
                        </span>
                        <span className="text-[0.84rem] font-semibold leading-tight">{cell.label}</span>
                        <LevelDots level={cell.level} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-ink-2" aria-hidden="true">
          <span className="font-semibold text-forest">Key:</span>
          {(
            [
              [3, "Peak"],
              [2, "Good supply"],
              [1, "Limited"],
              [0, "Not yet"],
            ] as const
          ).map(([lvl, label]) => (
            <span key={label} className="inline-flex items-center gap-2">
              <span className={`size-3.5 rounded border ${levelStyles[lvl]}`} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
