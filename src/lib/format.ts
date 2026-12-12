const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹2,400 */
export function formatRupees(amount: number): string {
  return `₹${inr.format(Math.round(amount))}`;
}

/** 1,000 kg */
export function formatKg(kg: number): string {
  return `${inr.format(kg)} kg`;
}

/** ₹120/kg */
export function formatRate(pricePerKg: number): string {
  return `${formatRupees(pricePerKg)}/kg`;
}
