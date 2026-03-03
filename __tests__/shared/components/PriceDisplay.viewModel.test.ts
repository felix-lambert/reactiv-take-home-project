import {createPriceViewModel} from '@shared/components/PriceDisplay.viewModel';

describe('createPriceViewModel', () => {
  it('detects a sale', () => {
    const price = {amount: '28.96', currencyCode: 'CAD'};
    const compareAt = {amount: '45.0', currencyCode: 'CAD'};
    const vm = createPriceViewModel(price, compareAt);

    expect(vm.isOnSale).toBe(true);
    expect(vm.discountLabel).toBe('-36%');
    expect(vm.accessibilityLabel).toContain('On sale for');
    expect(vm.accessibilityLabel).toContain('was');
  });

  it('returns no discount when compareAtPrice is null', () => {
    const price = {amount: '28.96', currencyCode: 'CAD'};
    const vm = createPriceViewModel(price, null);

    expect(vm.isOnSale).toBe(false);
    expect(vm.discountLabel).toBeNull();
    expect(vm.accessibilityLabel).toBe('$28.96');
  });
});
