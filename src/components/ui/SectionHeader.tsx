import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  /** Heading id, so the parent <section> can reference it with aria-labelledby */
  id?: string;
  className?: string;
};

export function SectionHeader({ eyebrow, title, intro, align = "left", id, className = "" }: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div className={`max-w-[46rem] ${centered ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${centered ? "justify-center before:hidden sm:before:block" : ""}`}>{eyebrow}</p>
      )}
      <h2 id={id} className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.75rem)]">
        {title}
      </h2>
      {intro && <p className="mt-3.5 text-[1.05rem] text-ink-2">{intro}</p>}
    </div>
  );
}
