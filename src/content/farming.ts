import { images, type SiteImage } from "./images";

export type PracticeStep = {
  season: string;
  title: string;
  description: string;
  detail: string;
  image: SiteImage;
};

export const practiceSteps: PracticeStep[] = [
  {
    season: "July – September",
    title: "Post-Harvest Canopy Pruning & Composting",
    description:
      "After the summer harvest ends, dry branches are selectively pruned to invite sunlight and airflow deep inside every tree canopy.",
    detail: "Farmyard compost, neem cake, and orchard leaf mulch nourish soil microbes during the monsoon rains.",
    image: images.heroOrchard,
  },
  {
    season: "December – February",
    title: "Blossom Protection & Natural Pollination",
    description:
      "Cool winter nights trigger abundant golden flower panicles while resident orchard bees pollinate rows naturally.",
    detail: "Gentle botanical neem sprays and minimal-disturbance care protect tender panicles without harsh residues.",
    image: images.orchardBlossom,
  },
  {
    season: "February – March",
    title: "Root-Zone Moisture & Fruit Development",
    description:
      "Measured drip irrigation around the outer canopy supports steady fruit sizing without diluting natural sugars.",
    detail: "Natural thinning leaves balanced clusters on strong limbs so each mango develops full weight and aroma.",
    image: images.neelam,
  },
  {
    season: "April – June",
    title: "Early-Morning Bamboo-Net Harvesting",
    description:
      "We harvest between 6 AM and 10 AM while fruit temperature is cool, plucking each mango individually with a netted pole.",
    detail: "Leaving a small stem attached seals natural latex and keeps each fruit clean and unblemished.",
    image: images.orchardHarvest,
  },
  {
    season: "48 – 96 Hours",
    title: "Carbide-Free Natural Paddy-Hay Ripening",
    description:
      "Mangoes are washed gently, dried in shade, and layered inside fragrant paddy straw beds in our cool ripening room.",
    detail: "Natural warmth slowly converts starch into honeyed fructose — zero calcium carbide, ever.",
    image: images.alphonso,
  },
  {
    season: "Same-Day Dispatch",
    title: "Hand Grading & Ventilated Box Packing",
    description:
      "Each batch is sorted by weight and variety into breathable 5 kg retail boxes or cushioned wholesale crates.",
    detail: "Ready for direct family deliveries, local retail partners, and regional supermarket supply.",
    image: images.orchardPacking,
  },
];

/** 0 = not yet, 1 = light, 2 = good, 3 = peak */
export type HarvestLevel = 0 | 1 | 2 | 3;

export const harvestMonths = ["April", "May", "June"] as const;

export type CalendarRow = {
  variety: string;
  note: string;
  months: { label: string; level: HarvestLevel }[];
};

export const harvestCalendar: CalendarRow[] = [
  {
    variety: "Banganapalli (Safeda)",
    note: "Ideal for 5 kg family boxes and high-volume supermarket supply.",
    months: [
      { label: "Peak Harvest", level: 3 },
      { label: "Abundant", level: 2 },
      { label: "Final Lots", level: 1 },
    ],
  },
  {
    variety: "Alphonso",
    note: "Limited tree-matured batches cushioned in dry hay crates.",
    months: [
      { label: "Peak Aroma", level: 3 },
      { label: "Mid Pick", level: 2 },
      { label: "Season Ends", level: 1 },
    ],
  },
  {
    variety: "Himayat (Imam Pasand)",
    note: "Heirloom connoisseur variety harvested in selective smaller batches.",
    months: [
      { label: "Early Blush", level: 1 },
      { label: "Peak Reserve", level: 3 },
      { label: "Late Pick", level: 2 },
    ],
  },
  {
    variety: "Neelam",
    note: "Signature late-season variety extending sweet mango supply into late June.",
    months: [
      { label: "Maturing", level: 0 },
      { label: "First Pick", level: 2 },
      { label: "Peak Harvest", level: 3 },
    ],
  },
];

export const guarantees = [
  {
    icon: "shield",
    title: "100% Carbide-Free Promise",
    body: "We never use industrial ripening agents. Natural hay ripening ensures authentic sweetness from skin to stone.",
  },
  {
    icon: "map",
    title: "45-Acre Single-Origin Traceability",
    body: "Every crate originates directly from our 3,200 family-tended trees in Lakshmipuram, Chittoor.",
  },
  {
    icon: "sunrise",
    title: "Cool-Hour Dawn Picking",
    body: "Harvesting before peak midday heat dramatically extends shelf life during transit to your home or store.",
  },
] as const;
