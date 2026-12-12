import type { Metadata } from "next";
import { ContactCards } from "@/components/contact/ContactCards";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationPanel } from "@/components/contact/LocationPanel";
import { PageBanner } from "@/components/layout/PageBanner";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: pages.contact.title,
  description: pages.contact.metaDescription,
};

export default function ContactPage() {
  return (
    <>
      <PageBanner intro={pages.contact} />
      <ContactCards />
      <section aria-label="Message and location" className="section-y bg-cream">
        <div className="container-site grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <ContactForm />
          <LocationPanel />
        </div>
      </section>
    </>
  );
}
