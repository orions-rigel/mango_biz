import { useId } from "react";
import { site } from "@/content/site";

/** The mango glyph used inside both the lockup icon and the crest. */
function MangoGlyph({ gradientId }: { gradientId: string }) {
  return (
    <>
      <defs>
        <radialGradient id={gradientId} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#fff2a8" />
          <stop offset="0.5" stopColor="#f4c542" />
          <stop offset="1" stopColor="#d99a14" />
        </radialGradient>
      </defs>
      <path
        d="M50 33c-9.5 0-16 8.2-16 18.6C34 62.6 41.5 70 50.8 70 60 70 66 62.4 66 52.6 66 41.8 59.6 33 50 33Z"
        fill={`url(#${gradientId})`}
        stroke="#174b2b"
        strokeWidth="2.4"
        transform="rotate(-18 50 52)"
      />
      <path d="M49 33.5c0-3.4 1.6-6.4 4.4-8.3" stroke="#174b2b" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M53 27.5c4.6-5.6 11.8-6.4 16-3.4-3.6 5.6-10.6 7.2-16 3.4Z" fill="#5b8431" stroke="#174b2b" strokeWidth="1.8" />
    </>
  );
}

/** Round icon + two-line wordmark used in the header. */
export function BrandLockup({ className = "" }: { className?: string }) {
  const gid = useId();
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 100 100" className="size-11 shrink-0" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="#fef4d4" stroke="#174b2b" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="#f4c542" strokeWidth="2" />
        <MangoGlyph gradientId={gid} />
      </svg>
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="font-display text-[1.2rem] font-bold uppercase tracking-[0.09em] text-forest">
          {site.wordmark.title}
        </span>
        <span className="mt-1 text-[0.64rem] font-bold uppercase tracking-[0.2em] text-leaf">
          {site.wordmark.subtitle}
        </span>
      </span>
    </span>
  );
}

/** Circular estate seal with ring lettering. Decorative. */
export function BrandCrest({ size = 72, className = "" }: { size?: number; className?: string }) {
  const gid = useId();
  const pathId = `${gid}-ring`;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 drop-shadow-[0_8px_18px_rgba(23,75,43,0.18)] ${className}`}
    >
      <defs>
        <path id={pathId} d="M50 50 m-35 0 a35 35 0 1 1 70 0 a35 35 0 1 1 -70 0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="#fffcf4" stroke="#174b2b" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#f4c542" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="27" fill="#fef4d4" stroke="#5b8431" strokeWidth="1" />
      <text fontSize="7.4" fontWeight="700" letterSpacing="1.6" fill="#174b2b" fontFamily="var(--font-jakarta), sans-serif">
        <textPath href={`#${pathId}`} startOffset="0">
          SUNRISE · MANGO ESTATES · EST. 2008 · CHITTOOR ·
        </textPath>
      </text>
      <g transform="translate(14.5 15) scale(0.71)">
        <MangoGlyph gradientId={`${gid}-g`} />
      </g>
    </svg>
  );
}
