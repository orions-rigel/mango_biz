import { defaultEnquiryMessage, site } from "@/content/site";
import { BOX_SIZE_KG, type Variety } from "@/content/varieties";
import { formatRate } from "./format";

/** Builds a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string = defaultEnquiryMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function varietyEnquiryLink(variety: Variety): string {
  return whatsappLink(
    `Hello ${site.name}! I would like to enquire about ${variety.name} (${formatRate(variety.pricePerKg)}, ${BOX_SIZE_KG} kg boxes).`,
  );
}
