/** Raqamni o'zbek formatida ajratib chiqaradi: 12000 -> "12 000". */
export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "0";
  return new Intl.NumberFormat("uz-UZ").format(value);
}

/** Narxni dollar belgisi bilan ko'rsatadi: 12000 -> "$12 000". */
export function formatPrice(value: number): string {
  return `$${formatNumber(value)}`;
}

/** Probeg/yurgan masofani ko'rsatadi: 12000 -> "12 000 km". */
export function formatMileage(value: number): string {
  return `${formatNumber(value)} km`;
}
