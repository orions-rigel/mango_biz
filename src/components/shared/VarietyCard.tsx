import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { BOX_SIZE_KG, type Variety } from "@/content/varieties";
import { formatRate, formatRupees } from "@/lib/format";
import { varietyEnquiryLink } from "@/lib/whatsapp";

type VarietyCardProps = {
  variety: Variety;
  /** Catalogue page shows tasting notes and pack details */
  detailed?: boolean;
  /** Briefly ring the card when arriving from a ?variety= link */
  highlighted?: boolean;
  sizes?: string;
};

export function VarietyCard({ variety, detailed = false, highlighted = false, sizes }: VarietyCardProps) {
  const headingId = `variety-${variety.slug}`;
  return (
    <article
      id={variety.slug}
      aria-labelledby={headingId}
      className={`card-surface group flex h-full scroll-mt-28 flex-col overflow-hidden transition-[transform,box-shadow] duration-300 ease-[var(--ease-premium)] hover:-translate-y-1 hover:shadow-card ${
        highlighted ? "ring-[3px] ring-gold ring-offset-4 ring-offset-cream-light" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-cream ${detailed ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={variety.image.src}
          alt={variety.image.alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-forest/15 bg-[#fffdf7]/95 px-3 py-1 text-[0.74rem] font-bold text-forest backdrop-blur">
          {variety.badge}
        </span>
        <span className="absolute bottom-3.5 right-3.5 rounded-full bg-gold px-3.5 py-1.5 font-display text-[1.05rem] font-bold text-forest-deep shadow-[0_8px_20px_-6px_rgba(15,53,30,0.45)]">
          {formatRate(variety.pricePerKg)}
        </span>
      </div>

      <div className={`flex flex-1 flex-col ${detailed ? "p-6 md:p-7" : "p-5"}`}>
        <div className="flex items-start justify-between gap-3">
          <h3 id={headingId} className={detailed ? "text-[1.5rem]" : "text-[1.18rem]"}>
            {variety.name}
          </h3>
          <span className="mt-1 shrink-0 text-[0.76rem] font-semibold text-leaf">{variety.harvestWindow}</span>
        </div>
        <p className={`mt-2.5 font-medium text-ink ${detailed ? "text-[1rem]" : "text-[0.92rem]"}`}>
          {variety.summary}
        </p>

        {detailed && (
          <>
            <p className="mt-3 text-[0.95rem] text-ink-2">{variety.tastingNotes}</p>
            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-[var(--radius-sm)] bg-cream-light p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Standard Pack</dt>
                <dd className="mt-0.5 font-semibold text-forest">
                  {BOX_SIZE_KG} kg ({formatRupees(variety.pricePerKg * BOX_SIZE_KG)})
                </dd>
              </div>
              <div>
                <dt className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Orchard Block</dt>
                <dd className="mt-0.5 font-semibold text-forest">{variety.orchardBlock}</dd>
              </div>
            </dl>
          </>
        )}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Characteristics">
          {variety.tags.map((tag) => (
            <li key={tag} className="pill-badge">
              {tag}
            </li>
          ))}
        </ul>

        <div className={`mt-auto flex flex-wrap gap-2 pt-5 ${detailed ? "" : "flex-col items-start"}`}>
          <LinkButton
            href={varietyEnquiryLink(variety)}
            variant="gold"
            size="sm"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
            aria-label={`Enquire about ${variety.name} on WhatsApp`}
          >
            Enquire on WhatsApp
          </LinkButton>
          <LinkButton
            href={`/bulk-orders?variety=${variety.shortName}`}
            variant="outline"
            size="sm"
            aria-label={`Request a bulk quote for ${variety.name}`}
          >
            Request Bulk Quote
          </LinkButton>
        </div>
      </div>
    </article>
  );
}
