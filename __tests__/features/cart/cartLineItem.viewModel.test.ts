import {
  createCartLineItemViewModel,
  formatItemCount,
} from '@features/cart/viewModels/cartLineItem.viewModel';
import {mockCartItem} from '@tests/fixtures';

describe('createCartLineItemViewModel', () => {
  it('computes line total from price and quantity', () => {
    const vm = createCartLineItemViewModel(mockCartItem);

    // 28.96 * 2 = 57.92
    expect(vm.lineTotal.amount).toBe('57.92');
    expect(vm.lineTotal.currencyCode).toBe('CAD');
  });

  it('builds accessibility label with total and currency', () => {
    const vm = createCartLineItemViewModel(mockCartItem);

    expect(vm.lineTotalAccessibilityLabel).toBe('Line total: 57.92 CAD');
  });

  it('handles single quantity', () => {
    const single = {...mockCartItem, quantity: 1};
    const vm = createCartLineItemViewModel(single);

    expect(vm.lineTotal.amount).toBe('28.96');
  });
});

describe('formatItemCount', () => {
  it('uses singular for 1', () => {
    expect(formatItemCount(1)).toBe('1 item');
  });

  it('uses plural for other counts', () => {
    expect(formatItemCount(0)).toBe('0 items');
    expect(formatItemCount(5)).toBe('5 items');
  });
});
