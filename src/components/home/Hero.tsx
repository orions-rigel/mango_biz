"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BrandCrest } from "@/components/brand/BrandMark";
import { LinkButton } from "@/components/ui/LinkButton";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

const ease = [0.22, 1, 0.36, 1] as const;
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-sunrise border-b-4 border-gold">
      <div className="container-site grid items-center gap-10 py-[clamp(2.5rem,5vw,4.75rem)] lg:grid-cols-[1.02fr_1.18fr] lg:gap-14">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.09 }}>
          <motion.p variants={item} className="eyebrow">
            {site.location.full} · Est. {site.established}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-4 text-[clamp(2.45rem,5vw,4rem)] leading-[1.06]"
          >
            Experience the Taste of Nature.
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-[34rem] text-[1.08rem] text-ink-2">
            Discover handpicked mangoes grown in our orchards in the heart of Andhra Pradesh. Carefully harvested and
            delivered with freshness and quality in mind.
          </motion.p>
          <motion.p variants={item} className="mt-5 flex flex-col gap-0.5 border-l-[3px] border-gold pl-4 text-[0.94rem] text-ink-2">
            <strong className="font-semibold text-forest">{site.tagline}</strong>
            <span>{site.subTagline}</span>
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkButton
              href="/mangoes"
              variant="gold"
              iconEnd={<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />}
              className="group/btn"
            >
              Explore Our Mangoes
            </LinkButton>
            <LinkButton
              href={whatsappLink()}
              variant="outline-light"
              icon={<MessageCircle aria-hidden="true" className="size-4" />}
            >
              Enquire on WhatsApp
            </LinkButton>
          </motion.div>
        </motion.div>

        <motion.figure
          initial={{ scale: 1.03, y: 12 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease }}
          className="relative overflow-hidden rounded-[var(--radius-lg)] border-2 border-gold/60 bg-cream shadow-elevated"
        >
          <div className="relative aspect-[16/10]">
            <Image
              src={images.heroOrchard.src}
              alt={images.heroOrchard.alt}
              fill
              priority
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="flex items-center gap-3 border-t border-gold/40 bg-[#fffdf7] px-4 py-3 sm:absolute sm:bottom-4 sm:left-4 sm:rounded-[var(--radius-md)] sm:border sm:border-gold/60 sm:bg-[#fffdf7]/95 sm:py-2.5 sm:pl-2.5 sm:pr-5 sm:shadow-soft sm:backdrop-blur">
            <BrandCrest size={60} />
            <span>
              <span className="block font-display text-[1.05rem] font-semibold text-forest">
                {site.harvestSeason} Harvest
              </span>
              <span className="block text-[0.8rem] text-ink-2">Carbide-Free · Traditional Orchard Care</span>
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
