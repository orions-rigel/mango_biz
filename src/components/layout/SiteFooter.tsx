import Link from "next/link";
import { BrandCrest } from "@/components/brand/BrandMark";
import { contactChannels } from "@/content/contact";
import { navItems, site } from "@/content/site";
import { varieties } from "@/content/varieties";
import { formatRate } from "@/lib/format";

const linkClass = "text-[0.92rem] text-ink-2 transition-colors duration-200 hover:text-forest";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-gold bg-gradient-to-b from-cream to-sand text-ink-2">
      <div className="container-site grid gap-10 pb-12 pt-[clamp(3rem,5vw,4.5rem)] sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.15fr] lg:gap-9">
        <div>
          <div className="flex items-start gap-4">
            <BrandCrest size={96} />
            <div>
              <p className="font-display text-[1.35rem] font-semibold leading-tight text-forest">{site.name}</p>
              <p className="mt-1.5 text-[0.95rem] font-semibold text-forest">{site.tagline}</p>
              <p className="mt-0.5 text-[0.84rem] text-ink-muted">{site.subTagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-[38ch] text-[0.92rem]">
            Family-owned mango orchards cultivating Banganapalli, Himayat, Alphonso, and Neelam mangoes across{" "}
            {site.acres} acres in {site.location.district} since {site.established}.
          </p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="mb-4 text-[1.05rem]">
            Explore Farm
          </h2>
          <ul className="flex flex-col gap-2.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-varieties">
          <h2 id="footer-varieties" className="mb-4 text-[1.05rem]">
            Mango Varieties
          </h2>
          <ul className="flex flex-col gap-2.5">
            {varieties.map((v) => (
              <li key={v.slug}>
                <Link href={`/mangoes?variety=${v.slug}`} className={`${linkClass} flex justify-between gap-3`}>
                  <span>{v.name}</span>
                  <span className="whitespace-nowrap font-bold text-leaf">{formatRate(v.pricePerKg)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-[1.05rem]">Orchard Desk</h2>
          <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-2.5 text-[0.88rem]">
            {contactChannels.map((c) => (
              <div key={c.label} className="contents">
                <dt className="text-ink-muted">{c.label}</dt>
                <dd className="font-semibold [overflow-wrap:anywhere] text-forest">
                  {c.href ? (
                    <a
                      href={c.href}
                      className="transition-colors hover:text-leaf"
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-line bg-[#fffdf7]/70 py-5 text-[0.8rem]">
        <div className="container-site flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location.full}
          </p>
          <p className="font-medium text-forest md:text-right">{site.demoDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
