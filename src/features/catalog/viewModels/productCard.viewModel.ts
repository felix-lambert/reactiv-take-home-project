import type { Product } from '@shared/types';
import type { ProductCardViewModel } from '@features/catalog/viewModels/productCard.viewModel.types';
import { hasDiscount } from '@shared/viewModels/money.viewModel';

export function createProductCardViewModel(
  product: Product,
): ProductCardViewModel {
  const { minVariantPrice } = product.priceRange;
  const { minVariantPrice: compareMin } = product.compareAtPriceRange;
  const compareAtPrice = parseFloat(compareMin.amount) > 0 ? compareMin : null;

  const isOnSale = hasDiscount(minVariantPrice, compareAtPrice);
  const isSoldOut = !product.availableForSale;

  const badge = isSoldOut ? 'soldOut' : isOnSale ? 'sale' : null;

  const parts = [product.title];
  if (isOnSale) {
    parts.push(', on sale');
  }
  if (isSoldOut) {
    parts.push(', sold out');
  }
  parts.push(
    `, from ${minVariantPrice.amount} ${minVariantPrice.currencyCode}`,
  );

  return {
    imageUrl: product.images[0]?.url ?? '',
    title: product.title,
    vendor: product.vendor,
    price: minVariantPrice,
    compareAtPrice,
    showFromPrefix: product.variants.length > 1,
    badge,
    isSoldOut,
    accessibilityLabel: parts.join(''),
  };
}
