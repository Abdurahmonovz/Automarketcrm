/**
 * Tayyor brend logotiplari (backend yo‘q / mock rejimda jadvalda ko‘rinishi uchun).
 * Manba: github.com/filippofilip95/car-logos-dataset (jsdelivr CDN orqali).
 */
const LOGO_CDN =
  "https://cdn.jsdelivr.net/gh/filippofilip95/car-logos-dataset@master/logos/optimized";

const KNOWN_BRAND_LOGO_URLS: Record<string, string> = {
  chevrolet: `${LOGO_CDN}/chevrolet.png`,
  toyota: `${LOGO_CDN}/toyota.png`,
  bmw: `${LOGO_CDN}/bmw.png`,
  mercedes: `${LOGO_CDN}/mercedes-benz.png`,
  "mercedes-benz": `${LOGO_CDN}/mercedes-benz.png`,
  "mercedes benz": `${LOGO_CDN}/mercedes-benz.png`,
};

function normalizeBrandKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

/** Brend nomi bo‘yicha tayyor logo URL (mavjud bo‘lmasa undefined). */
export function getDefaultBrandLogoUrl(brandName: string): string | undefined {
  const key = normalizeBrandKey(brandName);
  return KNOWN_BRAND_LOGO_URLS[key];
}

export interface BrandLike {
  id: number;
  name: string;
  logoUrl?: string;
}

/**
 * Saqlash uchun logo: avvalo ro‘yxatda bir xil nomdagi boshqa brendning rasmi,
 * bo‘lmasa tayyor (Chevrolet/Toyota/BMW/Mercedes) URL.
 * `excludeId` — tahrirlanayotgan qatorni hisobga olmaslik uchun.
 */
export function resolveBrandLogoFromNameAndList(
  brandName: string,
  allBrands: BrandLike[],
  excludeId: number | null,
): string | undefined {
  const key = normalizeBrandKey(brandName);
  if (!key) return undefined;

  const duplicateWithLogo = allBrands.find(
    (b) =>
      normalizeBrandKey(b.name) === key &&
      (excludeId === null || b.id !== excludeId) &&
      !!b.logoUrl?.trim(),
  );
  if (duplicateWithLogo?.logoUrl) return duplicateWithLogo.logoUrl.trim();

  return getDefaultBrandLogoUrl(brandName);
}
