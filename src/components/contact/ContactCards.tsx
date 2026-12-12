import { Camera, Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DemoNote } from "@/components/ui/DemoNote";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactChannels, type ContactChannel } from "@/content/contact";
import { site } from "@/content/site";

const icons: Record<ContactChannel["icon"], LucideIcon> = {
  phone: Phone,
  whatsapp: MessageCircle,
  mail: Mail,
  instagram: Camera,
  map: MapPin,
  clock: Clock,
};

export function ContactCards() {
  return (
    <section aria-labelledby="contact-cards-heading" className="section-y">
      <div className="container-site">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader id="contact-cards-heading" eyebrow={site.name} title="Business Contact Details" />
          <DemoNote>These are placeholders, not actual business contacts.</DemoNote>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactChannels.map((c, i) => {
            const Icon = icons[c.icon];
            return (
              <Reveal
                as="li"
                key={c.label}
                delay={(i % 3) * 0.07}
                className={`flex list-none items-start gap-4 rounded-[var(--radius-md)] border p-6 shadow-soft transition-[transform,border-color] duration-300 hover:-translate-y-0.5 ${
                  c.highlight ? "border-gold/70 bg-gold-soft" : "border-line bg-white hover:border-gold/60"
                }`}
              >
                <span
                  className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full ${
                    c.highlight ? "bg-gold text-forest-deep" : "bg-leaf-soft text-forest"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-ink-muted">{c.label}</p>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="mt-1 block font-display [overflow-wrap:anywhere] text-[1rem] sm:text-[1.15rem] font-semibold text-forest underline-offset-4 hover:underline"
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-[1.15rem] font-semibold text-forest">{c.value}</p>
                  )}
                  {c.highlight && c.href && (
                    <LinkButton href={c.href} variant="gold" size="sm" className="mt-4">
                      Start WhatsApp Chat
                    </LinkButton>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
