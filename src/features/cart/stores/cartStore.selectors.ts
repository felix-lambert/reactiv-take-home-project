import type { CartState } from '@features/cart/stores/cartStore.types';
import type { CartSummary } from '@shared/types';
import { moneyToNumber } from '@shared/viewModels/money.viewModel';
import { DEFAULT_CURRENCY_CODE } from '@shared/constants';

export function selectCartSummary(state: CartState): CartSummary {
  const currencyCode =
    state.items.length > 0
      ? state.items[0].price.currencyCode
      : DEFAULT_CURRENCY_CODE;

  let subtotal = 0;
  let totalItems = 0;

  for (const item of state.items) {
    subtotal += moneyToNumber(item.price) * item.quantity;
    totalItems += item.quantity;
  }

  return { subtotal, totalItems, currencyCode };
}

export function selectCartItemCount(state: CartState): number {
  return state.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectQuantityByVariantId(
  state: CartState,
  variantId: string,
): number {
  const item = state.items.find(i => i.variantId === variantId);
  return item?.quantity ?? 0;
}
