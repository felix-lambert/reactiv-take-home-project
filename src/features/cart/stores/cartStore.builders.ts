import type { CartLineItem, Product, Variant } from '@shared/types';

export function buildLineItem(
  product: Product,
  variant: Variant,
): CartLineItem {
  return {
    variantId: variant.id,
    productId: product.id,
    productTitle: product.title,
    variantTitle: variant.title,
    price: variant.price,
    compareAtPrice: variant.compareAtPrice,
    quantity: 1,
    imageUrl: variant.image?.url ?? product.images[0]?.url ?? '',
  };
}
