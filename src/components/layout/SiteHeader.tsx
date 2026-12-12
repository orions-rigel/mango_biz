"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BrandLockup } from "@/components/brand/BrandMark";
import { LinkButton } from "@/components/ui/LinkButton";
import { navItems, site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Elevate the header once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 70rem)").matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line bg-[#fffdf7]/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_-18px_rgba(23,75,43,0.35)]" : ""
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} — home`} className="rounded-full" onClick={close}>
          <BrandLockup />
        </Link>

        <nav aria-label="Primary" className="hidden nav:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-full px-3 py-2 text-[0.9rem] font-semibold transition-colors duration-200 ${
                      active
                        ? "bg-gold-soft text-forest shadow-[inset_0_0_0_1px_rgba(244,197,66,0.75)]"
                        : "text-ink hover:bg-forest/[0.07] hover:text-forest"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <LinkButton
            href={whatsappLink()}
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            WhatsApp
          </LinkButton>
          <LinkButton href="/bulk-orders" variant="gold" size="sm" className="hidden md:inline-flex">
            Bulk Enquiry
          </LinkButton>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line bg-white transition-colors hover:border-forest/40 nav:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`block h-0.5 rounded bg-forest transition-all duration-300 ease-[var(--ease-premium)] ${
                    open && i === 0 ? "translate-y-[7px] rotate-45" : ""
                  } ${open && i === 1 ? "opacity-0" : ""} ${open && i === 2 ? "-translate-y-[7px] -rotate-45" : ""}`}
                />
              ))}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-cream-light shadow-card nav:hidden"
          >
            <nav aria-label="Mobile" className="container-site max-h-[calc(100dvh-4.5rem)] overflow-y-auto pb-6 pt-4">
              <ul className="flex flex-col gap-1">
                {navItems.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i + 0.05, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-[10px] border px-4 py-3 text-base font-semibold transition-colors ${
                          active
                            ? "border-gold/70 bg-gold-soft text-forest"
                            : "border-transparent text-ink hover:bg-forest/[0.05]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-3 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-2">
                <LinkButton
                  href={whatsappLink()}
                  variant="outline"
                  onClick={close}
                  icon={<MessageCircle aria-hidden="true" className="size-4" />}
                >
                  Enquire on WhatsApp
                </LinkButton>
                <LinkButton href="/bulk-orders" variant="gold" onClick={close}>
                  Bulk Enquiry
                </LinkButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
