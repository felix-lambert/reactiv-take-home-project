import {createProductCardViewModel} from '@features/catalog/viewModels/productCard.viewModel';
import {mockProduct, mockVariantBlackS} from '@tests/fixtures';

describe('createProductCardViewModel', () => {
  it('computes sale badge for a discounted, available product', () => {
    const vm = createProductCardViewModel(mockProduct);

    expect(vm.badge).toBe('sale');
    expect(vm.isSoldOut).toBe(false);
    expect(vm.showFromPrefix).toBe(true);
    expect(vm.accessibilityLabel).toContain('on sale');
    expect(vm.accessibilityLabel).not.toContain('sold out');
  });

  it('computes soldOut badge when product is unavailable', () => {
    const soldOut = {...mockProduct, availableForSale: false};
    const vm = createProductCardViewModel(soldOut);

    expect(vm.badge).toBe('soldOut');
    expect(vm.isSoldOut).toBe(true);
    expect(vm.accessibilityLabel).toContain('sold out');
  });

  it('returns null badge when no discount and available', () => {
    const noDiscount = {
      ...mockProduct,
      compareAtPriceRange: {
        maxVariantPrice: {amount: '0', currencyCode: 'CAD'},
        minVariantPrice: {amount: '0', currencyCode: 'CAD'},
      },
    };
    const vm = createProductCardViewModel(noDiscount);

    expect(vm.badge).toBeNull();
  });

  it('extracts image URL with fallback', () => {
    const vm = createProductCardViewModel(mockProduct);
    expect(vm.imageUrl).toBe(mockProduct.images[0].url);

    const noImages = {...mockProduct, images: []};
    const vm2 = createProductCardViewModel(noImages);
    expect(vm2.imageUrl).toBe('');
  });

  it('sets showFromPrefix based on variant count', () => {
    const singleVariant = {...mockProduct, variants: [mockVariantBlackS]};
    expect(createProductCardViewModel(singleVariant).showFromPrefix).toBe(false);
    expect(createProductCardViewModel(mockProduct).showFromPrefix).toBe(true);
  });
});
