import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { PageIntro } from "@/content/pages";
import { site } from "@/content/site";

/** Shared banner for every inner page: breadcrumb, eyebrow, H1 and lead. */
export function PageBanner({ intro }: { intro: PageIntro }) {
  return (
    <section className="bg-sunrise relative overflow-hidden border-b-[3px] border-gold">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-gold/25 blur-3xl"
      />
      <div className="container-site relative pb-[clamp(2.75rem,5vw,4rem)] pt-[clamp(1.75rem,3.5vw,2.75rem)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-[0.86rem]">
              <li>
                <Link href="/" className="font-semibold text-forest underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-ink-muted" />
              </li>
              <li aria-current="page" className="text-ink-muted">
                {intro.crumb}
              </li>
            </ol>
          </nav>
          <p className="rounded-full border border-line bg-white/80 px-3 py-1 text-[0.72rem] font-semibold text-forest">
            {site.demoLabel}
          </p>
        </div>

        <Reveal className="mt-8 max-w-[44rem] md:mt-10">
          <p className="eyebrow">{intro.eyebrow}</p>
          <h1 className="mt-3 text-[clamp(2.15rem,4.4vw,3.4rem)]">{intro.heading}</h1>
          <p className="mt-4 text-[1.05rem] text-ink-2 md:text-[1.1rem]">{intro.lead}</p>
        </Reveal>
      </div>
    </section>
  );
}
