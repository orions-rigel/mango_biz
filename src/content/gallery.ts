import { images, type SiteImage } from "./images";

export type GalleryCategory = "orchards" | "harvest" | "packing" | "varieties";

export const galleryFilters: { value: GalleryCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "orchards", label: "Orchards" },
  { value: "harvest", label: "Harvest" },
  { value: "packing", label: "Packing" },
  { value: "varieties", label: "Varieties" },
];

export type GalleryPhoto = {
  id: string;
  title: string;
  caption: string;
  location: string;
  category: GalleryCategory;
  image: SiteImage;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "dawn-eastern-block",
    title: "Dawn Over the Eastern Mango Block",
    caption: "First golden light sweeping across mature trees laden with early-summer fruit.",
    location: "Block A · Lakshmipuram Ridge",
    category: "orchards",
    image: images.heroOrchard,
  },
  {
    id: "bamboo-net-harvest",
    title: "Traditional Bamboo-Net Harvesting",
    caption: "Experienced pickers gently lift fruit with long cloth-net poles so mangoes never drop to the earth.",
    location: "Block B · Banganapalli Grove",
    category: "harvest",
    image: images.orchardHarvest,
  },
  {
    id: "ventilated-box",
    title: "Ventilated 5 kg Box & Straw Cushioning",
    caption: "Hand-graded mangoes nestled carefully into natural paddy hay inside breathable corrugated boxes.",
    location: "Central Farm Packing House",
    category: "packing",
    image: images.orchardPacking,
  },
  {
    id: "winter-panicles",
    title: "Winter Panicles & Young Fruit Set",
    caption: "Fragrant January blossoms transitioning into vigorous young fruit clusters under morning dew.",
    location: "Block C · Heirloom Section",
    category: "orchards",
    image: images.orchardBlossom,
  },
  {
    id: "sliced-banganapalli",
    title: "Freshly Sliced Fibreless Banganapalli",
    caption: "Smooth golden Safeda mangoes with tender, fibre-free pulp harvested at peak sugar maturity.",
    location: "Block B · Morning Pick",
    category: "varieties",
    image: images.banganapalli,
  },
  {
    id: "himayat-selection",
    title: "Heirloom Himayat (Imam Pasand) Selection",
    caption: "Plump aromatic heirloom fruit cherished for its rich saffron flesh and floral perfume.",
    location: "Block C · Reserve Trees",
    category: "varieties",
    image: images.himayat,
  },
  {
    id: "alphonso-crate",
    title: "Hay-Ripened Alphonso Wooden Crate",
    caption: "Classic slatted crate lined with dry paddy straw to encourage even saffron-blush ripening.",
    location: "Eastern Slope · Ripening Room",
    category: "packing",
    image: images.alphonso,
  },
  {
    id: "neelam-basket",
    title: "June Basket of Late-Season Neelam",
    caption: "Woven bamboo harvest baskets keeping late-summer Neelam cool beneath glossy mango leaves.",
    location: "Southern Grove · June Harvest",
    category: "harvest",
    image: images.neelam,
  },
];

export type HarvestReel = {
  category: string;
  title: string;
  description: string;
  tags: string[];
  poster: SiteImage;
  /** Optional video in /public/videos, written as withBasePath("/videos/name.mp4"). Poster shows until one is added. */
  videoSrc?: string;
  duration: string;
};

export const harvestReels: HarvestReel[] = [
  {
    category: "Orchard Tour",
    title: "Dawn Walk Through Block A",
    description:
      "Morning sunbeams cut across 45 acres of mature canopies moments before the day's picking crew arrives.",
    tags: ["6:00 AM harvest start", "Natural mist & dew", "45-acre Chittoor grove"],
    poster: images.heroOrchard,
    duration: "00:06",
  },
  {
    category: "Harvest Method",
    title: "Bamboo-Net Picking Craft",
    description:
      "Zero-drop harvesting with traditional cotton-net poles keeps mango skin spotless and retains protective natural sap.",
    tags: ["Bruise-free picking", "Stem-on freshness", "Wicker field baskets"],
    poster: images.orchardHarvest,
    duration: "00:06",
  },
  {
    category: "Post-Harvest Care",
    title: "Natural Paddy-Straw Packing Shed",
    description:
      "Inside our ventilated farm shed where every fruit is hand-sorted by grade and cushioned in golden paddy hay.",
    tags: ["5 kg ventilated cartons", "Carbide-free hay bed", "Same-day dispatch"],
    poster: images.orchardPacking,
    duration: "00:06",
  },
];
