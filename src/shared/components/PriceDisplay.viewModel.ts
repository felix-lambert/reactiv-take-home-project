import type {Money} from '@shared/types';
import type {PriceViewModel} from '@shared/components/PriceDisplay.viewModel.types';
import {formatMoney, hasDiscount, discountPercentage} from '@shared/viewModels/money.viewModel';

export function createPriceViewModel(
  price: Money,
  compareAtPrice: Money | null,
): PriceViewModel {
  const isOnSale = hasDiscount(price, compareAtPrice);

  let discountLabel: string | null = null;
  if (isOnSale && compareAtPrice) {
    discountLabel = `-${discountPercentage(price, compareAtPrice)}%`;
  }

  let accessibilityLabel = formatMoney(price);
  if (isOnSale && compareAtPrice) {
    accessibilityLabel = `On sale for ${formatMoney(price)}, was ${formatMoney(compareAtPrice)}`;
  }

  return {isOnSale, discountLabel, accessibilityLabel};
}
