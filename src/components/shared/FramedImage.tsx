import Image from "next/image";
import type { SiteImage } from "@/content/images";

type FramedImageProps = {
  image: SiteImage;
  sizes: string;
  /** Tailwind aspect class, e.g. "aspect-[4/3]" */
  aspect?: string;
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/** Rounded, bordered photo frame used for split sections and story imagery. */
export function FramedImage({
  image,
  sizes,
  aspect = "aspect-[4/3]",
  priority,
  className = "",
  children,
}: FramedImageProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[var(--radius-lg)] border border-line bg-cream shadow-card ${aspect} ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.03]"
      />
      {children}
    </div>
  );
}
