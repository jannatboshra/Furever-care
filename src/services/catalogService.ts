import { ACCESSORIES_DATA } from '../data/accessories';
import { COMBOS_DATA } from '../data/combos';
import { CAT_CARE_GUIDE_DATA, DISEASE_GUIDES_DATA } from '../data/guides';
import { MEDICINES_DATA } from '../data/medicines';
import { delay } from '../lib/format';
import { ComboBundle, DiseaseGuide, Product } from '../types';

/**
 * Catalog Service
 * Replace the return bodies with Supabase queries (e.g., supabase.from('products').select('*'))
 * when connecting a real database.
 */

export async function getAccessories(): Promise<Product[]> {
  await delay(120);
  return ACCESSORIES_DATA;
}

export async function getMedicines(): Promise<Product[]> {
  await delay(120);
  return MEDICINES_DATA;
}

export async function getAllProducts(): Promise<Product[]> {
  await delay(100);
  return [...ACCESSORIES_DATA, ...MEDICINES_DATA];
}

export async function getProductByIdOrSlug(idOrSlug: string): Promise<Product | undefined> {
  await delay(110);
  return [...ACCESSORIES_DATA, ...MEDICINES_DATA].find(
    (item) => item.id === idOrSlug || item.slug === idOrSlug
  );
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  await delay(90);
  const pool = product.kind === 'medicine' ? MEDICINES_DATA : ACCESSORIES_DATA;
  const sameCategory = pool.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.petTypes.some((t) => product.petTypes.includes(t)))
  );
  return sameCategory.slice(0, limit);
}

export async function getCombos(): Promise<ComboBundle[]> {
  await delay(110);
  return COMBOS_DATA;
}

export async function getComboBySlug(slug: string): Promise<ComboBundle | undefined> {
  await delay(100);
  return COMBOS_DATA.find((c) => c.slug === slug || c.id === slug);
}

export async function getDiseases(): Promise<DiseaseGuide[]> {
  await delay(100);
  return DISEASE_GUIDES_DATA;
}

export async function getDiseaseBySlug(slug: string): Promise<DiseaseGuide | undefined> {
  await delay(100);
  return DISEASE_GUIDES_DATA.find((d) => d.slug === slug);
}

export async function getCatCareGuide() {
  await delay(100);
  const recommended = [...ACCESSORIES_DATA, ...MEDICINES_DATA].filter((p) =>
    CAT_CARE_GUIDE_DATA.recommendedProductIds.includes(p.id)
  );
  return {
    ...CAT_CARE_GUIDE_DATA,
    recommendedProducts: recommended,
  };
}
