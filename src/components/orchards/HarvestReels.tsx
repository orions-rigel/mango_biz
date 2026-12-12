import Image from "next/image";
import { Film } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { harvestReels } from "@/content/gallery";
import { site } from "@/content/site";

/**
 * Short reel cards. Until a `videoSrc` is supplied in content/gallery.ts the
 * card shows its poster frame; with one, it renders a native video player.
 */
export function HarvestReels() {
  return (
    <section aria-labelledby="reels-heading" className="section-y bg-cream">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            id="reels-heading"
            eyebrow={site.name}
            title="Orchard Harvest Reels"
            intro="Short visual stories highlighting dawn orchard walks, traditional picking craft, and gentle farm packing."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {harvestReels.map((reel, i) => (
            <Reveal key={reel.title} delay={i * 0.1} className="h-full">
              <article className="card-surface flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] bg-forest-deep">
                  {reel.videoSrc ? (
                    <video
                      className="size-full object-cover"
                      controls
                      preload="none"
                      poster={reel.poster.src}
                      aria-label={reel.title}
                    >
                      <source src={reel.videoSrc} type="video/mp4" />
                    </video>
                  ) : (
                    <>
                      <Image
                        src={reel.poster.src}
                        alt={reel.poster.alt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 to-transparent" />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#fffdf7]/95 px-3 py-1 text-[0.72rem] font-bold text-forest">
                        <Film aria-hidden="true" className="size-3.5" /> Reel preview
                      </span>
                    </>
                  )}
                  <span className="absolute right-3 top-3 rounded-full bg-forest-deep/80 px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-cream">
                    <span className="sr-only">Duration </span>
                    {reel.duration}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.74rem] font-bold uppercase tracking-[0.12em] text-leaf">{reel.category}</p>
                  <h3 className="mt-2 text-[1.2rem]">{reel.title}</h3>
                  <p className="mt-2 text-[0.92rem] text-ink-2">{reel.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Highlights">
                    {reel.tags.map((t) => (
                      <li key={t} className="pill-badge">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
