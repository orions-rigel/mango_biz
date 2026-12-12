import { BOX_SIZE_KG, varieties, type Variety } from "@/content/varieties";

/** Reference rate used for "Mixed varieties" — the average of all rates. */
export const MIXED_RATE = Math.round(varieties.reduce((sum, v) => sum + v.pricePerKg, 0) / varieties.length);

export function estimateTotal(pricePerKg: number, kg: number): number {
  return Math.max(0, pricePerKg) * Math.max(0, kg);
}

export function boxCount(kg: number): number {
  return Math.max(1, Math.ceil(kg / BOX_SIZE_KG));
}

export function rateFor(variety: Variety | undefined): number {
  return variety ? variety.pricePerKg : MIXED_RATE;
}

/** Clamp free-typed quantities into a sensible range. */
export function sanitiseKg(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100000, Math.max(0, Math.round(value)));
}
