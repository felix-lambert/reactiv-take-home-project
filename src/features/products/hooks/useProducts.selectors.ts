import type {Product} from '@shared/types';

export function selectProductById(
  products: Product[] | undefined,
  productId: string,
): Product | null {
  return products?.find(p => p.id === productId) ?? null;
}
