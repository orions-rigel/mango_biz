import { site } from "./site";
import { whatsappLink } from "@/lib/whatsapp";

export type ContactChannel = {
  icon: "phone" | "whatsapp" | "mail" | "instagram" | "map" | "clock";
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  highlight?: boolean;
};

export const contactChannels: ContactChannel[] = [
  { icon: "phone", label: "Phone", value: site.phone.display, href: site.phone.href },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: site.phone.display,
    href: whatsappLink(),
    external: true,
    highlight: true,
  },
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "instagram", label: "Instagram", value: site.instagram.handle, href: site.instagram.href, external: true },
  { icon: "map", label: "Address", value: site.location.short },
  { icon: "clock", label: "Working hours", value: site.hours },
];

/** Distances from the orchard. `x`/`y` place each town on the stylised map (0–100). */
export const corridors = [
  { place: "Chittoor Town", distance: "~18 km", time: "25 mins", x: 34, y: 58 },
  { place: "Tirupati", distance: "~70 km", time: "1 hr 30 mins", x: 56, y: 18 },
  { place: "Bengaluru", distance: "~185 km", time: "3 hrs 30 mins", x: 8, y: 84 },
  { place: "Chennai", distance: "~160 km", time: "3 hrs 15 mins", x: 92, y: 40 },
];

export const orchardMapPoint = { x: 42, y: 68 };
