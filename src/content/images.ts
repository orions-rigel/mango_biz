/**
 * Image library. Files live in /public/images and are currently illustrated
 * placeholders (see scripts/generate-placeholders.mjs). Swap any file for a
 * real photograph with the same name and aspect ratio — no code changes needed.
 */

import { withBasePath } from "@/lib/basePath";

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const images = {
  heroOrchard: {
    src: withBasePath("/images/hero-orchard.jpg"),
    alt: "Morning sunrise across the Sunrise Mango Estates orchard with wooden crates of freshly picked mangoes",
    width: 1600,
    height: 1000,
  },
  orchardHarvest: {
    src: withBasePath("/images/orchard-harvest.jpg"),
    alt: "Bamboo net pole and woven baskets of ripe mangoes beneath orchard trees in warm morning light",
    width: 1440,
    height: 1080,
  },
  orchardPacking: {
    src: withBasePath("/images/orchard-packing.jpg"),
    alt: "Farm packing shed with graded golden mangoes cushioned in straw inside ventilated 5 kg boxes",
    width: 1440,
    height: 1080,
  },
  orchardBlossom: {
    src: withBasePath("/images/orchard-blossom.jpg"),
    alt: "Mango blossom panicles and young green mangoes on a branch in soft morning light",
    width: 1440,
    height: 1080,
  },
  banganapalli: {
    src: withBasePath("/images/mango-banganapalli.jpg"),
    alt: "Golden-yellow Banganapalli mangoes on a woven cane tray with fresh leaves and a sliced fibreless half",
    width: 1200,
    height: 900,
  },
  himayat: {
    src: withBasePath("/images/mango-himayat.jpg"),
    alt: "Himayat mangoes with a golden-green blush and a sliced half on a forest green ceramic platter",
    width: 1200,
    height: 900,
  },
  alphonso: {
    src: withBasePath("/images/mango-alphonso.jpg"),
    alt: "Saffron-orange Alphonso mangoes cushioned in paddy straw inside a slatted wooden crate",
    width: 1200,
    height: 900,
  },
  neelam: {
    src: withBasePath("/images/mango-neelam.jpg"),
    alt: "Golden-amber Neelam mangoes on a handwoven bamboo tray lined with glossy mango leaves",
    width: 1200,
    height: 900,
  },
} satisfies Record<string, SiteImage>;
