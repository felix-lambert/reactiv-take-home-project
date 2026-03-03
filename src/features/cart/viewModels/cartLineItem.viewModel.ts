import type { CartLineItem, Money } from '@shared/types';
import type { CartLineItemViewModel } from '@features/cart/viewModels/cartLineItem.viewModel.types';
import {moneyToNumber} from '@shared/viewModels/money.viewModel';

export function createCartLineItemViewModel(
  item: CartLineItem,
): CartLineItemViewModel {
  const total = moneyToNumber(item.price) * item.quantity;
  const lineTotal: Money = {
    amount: total.toFixed(2),
    currencyCode: item.price.currencyCode,
  };

  return {
    lineTotal,
    lineTotalAccessibilityLabel: `Line total: ${total.toFixed(2)} ${
      item.price.currencyCode
    }`,
  };
}

export function formatItemCount(count: number): string {
  const noun = count === 1 ? 'item' : 'items';
  return `${count} ${noun}`;
}
