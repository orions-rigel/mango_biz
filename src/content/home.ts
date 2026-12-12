export type Stat = { value: number; suffix?: string; label: string; detail: string };

export const stats: Stat[] = [
  { value: 45, suffix: "+", label: "Acres of farmland", detail: "Fertile red-loam groves in Chittoor" },
  { value: 3200, suffix: "+", label: "Mango trees", detail: "Mature grafted & heirloom trees" },
  { value: 4, label: "Mango varieties", detail: "Banganapalli, Himayat, Alphonso & Neelam" },
  { value: 18, label: "Years of experience", detail: "Family stewardship since 2008" },
];

export const farmHighlights = [
  {
    title: "Handpicked at True Maturity",
    body: "Picked individually at dawn with traditional bamboo net poles to prevent bruising and preserve stem sap.",
  },
  {
    title: "Natural Paddy-Straw Ripening",
    body: "Zero calcium carbide or chemical accelerators — our fruit develops deep aroma slowly in golden hay.",
  },
  {
    title: "Retail Boxes & Wholesale Loads",
    body: "Carefully graded 5 kg family boxes alongside bulk orchard dispatches for supermarkets and fruit traders.",
  },
];

export const careChecklist = [
  "Orchard-floor composting & natural canopy pruning after monsoon",
  "Zero artificial calcium carbide — 100% paddy-straw ripening",
  "Ventilated 5 kg & wholesale crates packed fresh within hours of picking",
];
