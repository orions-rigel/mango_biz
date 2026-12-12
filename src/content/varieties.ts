import { images, type SiteImage } from "./images";

export type VarietyFilter = "fibreless" | "aromatic" | "early-mid" | "late";

export type Variety = {
  slug: string;
  /** Display name including the common alias */
  name: string;
  /** Short name used in forms and enquiry records */
  shortName: string;
  badge: string;
  pricePerKg: number;
  harvestWindow: string;
  summary: string;
  tastingNotes: string;
  orchardBlock: string;
  tags: string[];
  filters: VarietyFilter[];
  image: SiteImage;
};

export const BOX_SIZE_KG = 5;

export const varieties: Variety[] = [
  {
    slug: "banganapalli",
    name: "Banganapalli (Safeda)",
    shortName: "Banganapalli",
    badge: "Orchard Favourite",
    pricePerKg: 120,
    harvestWindow: "April – May",
    summary: "Sweet, juicy and fibreless. Available in 5 kg boxes.",
    tastingNotes:
      "Honeyed golden sweetness with smooth, melt-in-the-mouth fibreless flesh — prized across Andhra households for fresh slicing, desserts, and family gift boxes.",
    orchardBlock: "Lakshmipuram sun-washed sandy loam",
    tags: ["Fibreless", "Early-Mid Season", "5 kg Boxes"],
    filters: ["fibreless", "early-mid"],
    image: images.banganapalli,
  },
  {
    slug: "himayat",
    name: "Himayat (Imam Pasand)",
    shortName: "Himayat",
    badge: "Heirloom Reserve",
    pricePerKg: 220,
    harvestWindow: "May – June",
    summary: "Premium aromatic mango with rich flavour.",
    tastingNotes:
      "Large, regal South Indian heirloom prized for its thin skin, dense custard-like pulp, and complex floral-citrus aroma that lingers on the palate.",
    orchardBlock: "Low-yield heirloom orchard blocks",
    tags: ["Aromatic", "Heirloom", "5 kg Boxes"],
    filters: ["aromatic"],
    image: images.himayat,
  },
  {
    slug: "alphonso",
    name: "Alphonso",
    shortName: "Alphonso",
    badge: "Signature Gold",
    pricePerKg: 250,
    harvestWindow: "April – May",
    summary: "Rich aroma, smooth texture and premium taste.",
    tastingNotes:
      "Vibrant saffron-orange flesh with unmistakable tropical fragrance, velvety texture, and balanced sweetness ripened gently in dry paddy straw.",
    orchardBlock: "Sun-drenched eastern orchard slopes",
    tags: ["Aromatic", "Early-Mid Season", "5 kg Boxes"],
    filters: ["aromatic", "early-mid"],
    image: images.alphonso,
  },
  {
    slug: "neelam",
    name: "Neelam",
    shortName: "Neelam",
    badge: "Late-Season Classic",
    pricePerKg: 100,
    harvestWindow: "May – June",
    summary: "Sweet late-season variety with distinctive flavour.",
    tastingNotes:
      "Bright amber-gold flesh and lively honey-floral notes that carry the joy of summer harvest through June for homes, hotels, and artisanal kitchens.",
    orchardBlock: "Shaded southern mature orchard rows",
    tags: ["Late Season", "Distinctive Flavour", "5 kg Boxes"],
    filters: ["late"],
    image: images.neelam,
  },
];

export const varietyFilters: { value: VarietyFilter | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fibreless", label: "Fibreless" },
  { value: "aromatic", label: "Aromatic" },
  { value: "early-mid", label: "Early-Mid Season" },
  { value: "late", label: "Late Season" },
];

export const MIXED_VARIETIES = "Mixed varieties";

export function findVariety(key: string | null | undefined): Variety | undefined {
  if (!key) return undefined;
  const k = key.toLowerCase();
  return varieties.find((v) => v.slug === k || v.shortName.toLowerCase() === k);
}
