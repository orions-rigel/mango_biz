"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { GalleryPhoto } from "@/content/gallery";

type LightboxProps = {
  photos: GalleryPhoto[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

/**
 * Photo viewer built on the native <dialog> element: focus is trapped and
 * restored by the browser, Escape closes, ←/→ step through the photos.
 */
export function Lightbox({ photos, index, onIndexChange }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null && photos[index] !== undefined;
  const photo = open ? photos[index] : null;

  // Open the native dialog and lock page scroll while it is showing.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
      if (dialog.open) dialog.close();
    };
  }, [open]);

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + photos.length) % photos.length);
    },
    [index, photos.length, onIndexChange],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="lightbox-title"
      onClose={() => onIndexChange(null)}
      onKeyDown={onKeyDown}
      // Clicking the backdrop (the dialog element itself) closes it.
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto max-h-[100dvh] w-full max-w-[100vw] bg-transparent p-0 backdrop:bg-forest-deep/85 backdrop:backdrop-blur-sm open:animate-[lightbox-in_0.3s_var(--ease-premium)] sm:max-w-[min(72rem,94vw)]"
    >
      {photo && index !== null && (
        <div className="flex max-h-[100dvh] flex-col overflow-hidden bg-cream-light sm:rounded-[var(--radius-lg)] lg:flex-row">
          <div className="relative aspect-[4/3] w-full bg-forest-deep lg:aspect-auto lg:min-h-[34rem] lg:flex-[1.6]">
            <Image
              key={photo.id}
              src={photo.image.src}
              alt={photo.image.alt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-between p-3">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-forest shadow-soft transition hover:bg-white"
                aria-label="Previous photograph"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-forest shadow-soft transition hover:bg-white"
                aria-label="Next photograph"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto p-6 sm:p-8 lg:flex-1">
            <div className="flex items-start justify-between gap-4">
              <span className="pill-badge capitalize">{photo.category}</span>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="-mr-2 -mt-2 inline-flex size-11 items-center justify-center rounded-full text-forest transition hover:bg-forest/[0.07]"
                aria-label="Close photo viewer"
                autoFocus
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <h2 id="lightbox-title" className="text-[1.6rem]">
              {photo.title}
            </h2>
            <p className="text-ink-2">{photo.caption}</p>
            <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-leaf">
              <MapPin aria-hidden="true" className="size-4" />
              {photo.location}
            </p>
            <p className="mt-auto pt-4 text-sm text-ink-muted" aria-live="polite">
              Photo {index + 1} of {photos.length} · Use ← → keys to browse
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
