/**
 * Brand, contact and navigation data shared across the whole site.
 * All business details are fictional demo content.
 */

export const site = {
  name: "Sunrise Mango Estates",
  /** Full public URL without a trailing slash, e.g. https://user.github.io/browser — set by the deploy workflow. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  wordmark: { title: "Sunrise", subtitle: "Mango Estates" },
  tagline: "From Our Orchards to Your Home.",
  subTagline: "Freshness rooted in nature. Sweetness grown with care.",
  description:
    "Experience handpicked Banganapalli, Himayat, Alphonso and Neelam mangoes cultivated across 45 acres in Lakshmipuram, Chittoor, Andhra Pradesh.",
  established: 2008,
  acres: 45,
  trees: 3200,
  harvestSeason: "April – June",
  location: {
    village: "Lakshmipuram",
    district: "Chittoor",
    state: "Andhra Pradesh",
    full: "Lakshmipuram, Chittoor, Andhra Pradesh",
    short: "Lakshmipuram, Chittoor, AP",
  },
  hours: "8 AM – 6 PM",
  phone: { display: "+91 90000 00000", href: "tel:+919000000000" },
  whatsappNumber: "919000000000",
  email: "hello@sunrisemango.example",
  instagram: { handle: "@sunrisemangoestates", href: "https://instagram.com/sunrisemangoestates" },
  demoLabel: "Demo Brand Showcase · Fictional Data",
  demoDisclaimer:
    "All farm data, prices, enquiries, and contacts on this site are fictional demo content created for website demonstration.",
  priceDisclaimer: "All prices are fictional demo prices, not actual market quotations.",
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Mangoes", href: "/mangoes" },
  { label: "Our Orchards", href: "/orchards" },
  { label: "Farming Practices", href: "/farming-practices" },
  { label: "Bulk Orders", href: "/bulk-orders" },
  { label: "Contact Us", href: "/contact" },
];

export const defaultEnquiryMessage =
  "Hello Sunrise Mango Estates! I would like to enquire about fresh mangoes from your Chittoor orchards.";
