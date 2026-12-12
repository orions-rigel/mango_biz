"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, MapPin } from "lucide-react";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { galleryFilters, galleryPhotos, type GalleryCategory } from "@/content/gallery";
import { site } from "@/content/site";
import { Lightbox } from "./Lightbox";

type FilterValue = GalleryCategory | "all";

export function OrchardGallery() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [active, setActive] = useState<number | null>(null);
  const photos = useMemo(
    () => (filter === "all" ? galleryPhotos : galleryPhotos.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section aria-labelledby="gallery-heading" className="section-y">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="gallery-heading"
            eyebrow={site.location.full}
            title="Orchard Photography Gallery"
            intro="Filter scenes from across our groves, seasonal picking, packing shed, and harvest varieties."
          />
          <ChipGroup label="Filter orchard photographs" options={galleryFilters} value={filter} onChange={setFilter} />
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {photos.length} photographs
        </p>

        <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {photos.map((photo, i) => (
              <motion.li
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`card-surface group overflow-hidden ${
                  filter === "all" && i === 0 ? "lg:col-span-2 lg:row-span-1" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-cream text-left lg:aspect-auto lg:h-64"
                  aria-label={`View photograph: ${photo.title}`}
                >
                  <Image
                    src={photo.image.src}
                    alt={photo.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#fffdf7]/95 px-3 py-1 text-[0.74rem] font-bold capitalize text-forest">
                    {photo.category}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 right-3.5 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-forest opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                  >
                    <Expand className="size-4" />
                  </span>
                </button>
                <div className="p-5">
                  <p className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-leaf">
                    <MapPin aria-hidden="true" className="size-3.5" />
                    {photo.location}
                  </p>
                  <h3 className="mt-1.5 text-[1.15rem]">{photo.title}</h3>
                  <p className="mt-1.5 text-[0.9rem] text-ink-2">{photo.caption}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
      <Lightbox photos={photos} index={active} onIndexChange={setActive} />
    </section>
  );
}
