/** Per-page SEO metadata and banner copy for the inner pages. */

export type PageIntro = {
  title: string;
  metaDescription: string;
  crumb: string;
  eyebrow: string;
  heading: string;
  lead: string;
};

export const pages = {
  about: {
    title: "About Us",
    metaDescription:
      "The story of Sunrise Mango Estates — a family-owned mango farm established in 2008 across 45 acres in Lakshmipuram, Chittoor.",
    crumb: "About Us",
    eyebrow: "Established 2008 · Chittoor District",
    heading: "From Our Orchards to Your Home.",
    lead: "Sunrise Mango Estates is a family-owned mango farm established in 2008. Located in the fertile agricultural region of Andhra Pradesh, our orchards are dedicated to cultivating delicious mango varieties with care and traditional farming knowledge.",
  },
  mangoes: {
    title: "Our Mangoes",
    metaDescription:
      "Banganapalli, Himayat, Alphonso and Neelam mangoes from Chittoor — tasting notes, harvest windows, 5 kg box pricing and a quick price estimator.",
    crumb: "Our Mangoes",
    eyebrow: "April – June Harvest Catalogue",
    heading: "Handpicked Mango Varieties",
    lead: "Freshness rooted in nature. Sweetness grown with care. Explore our four signature Chittoor cultivars available in 5 kg boxes and wholesale loads.",
  },
  orchards: {
    title: "Our Orchards",
    metaDescription:
      "Walk through the 45-acre Sunrise Mango Estates orchards — blossoms, bamboo-net harvesting and natural paddy-straw packing.",
    crumb: "Our Orchards",
    eyebrow: "45 Acres in Lakshmipuram, Chittoor",
    heading: "Inside Sunrise Mango Estates",
    lead: "Walk beneath our 3,200 mango trees — from golden morning blossoms and traditional bamboo-net picking to natural paddy-hay packing.",
  },
  farming: {
    title: "Farming Practices",
    metaDescription:
      "Low-intervention orchard care from monsoon pruning to carbide-free paddy-straw ripening, plus a seasonal harvest calendar.",
    crumb: "Farming Practices",
    eyebrow: "Traditional Orchard Management",
    heading: "How Our Mangoes Grow",
    lead: "Great flavour begins months before summer. Across all 3,200 trees, we follow thoughtful, low-intervention orchard care from monsoon pruning to straw ripening.",
  },
  bulk: {
    title: "Bulk Orders",
    metaDescription:
      "Order 5 kg family boxes or request wholesale mango quotations for supermarkets, fruit traders and corporate gifting.",
    crumb: "Bulk Orders",
    eyebrow: "Retail Boxes & Wholesale Enquiries",
    heading: "Bulk Orders & Enquiry Desk",
    lead: "Order 5 kg family boxes or request seasonal wholesale quotations for supermarkets, fruit traders, and corporate gifting.",
  },
  contact: {
    title: "Contact Us",
    metaDescription:
      "Phone, WhatsApp, email and directions for the Sunrise Mango Estates orchard desk in Lakshmipuram, Chittoor.",
    crumb: "Contact Us",
    eyebrow: "Reach Our Orchard Desk",
    heading: "Visit or Message Sunrise Mango Estates",
    lead: "Planning a seasonal box order, orchard visit, or wholesale partnership? Connect directly with our Chittoor farm desk during harvest hours.",
  },
} satisfies Record<string, PageIntro>;
