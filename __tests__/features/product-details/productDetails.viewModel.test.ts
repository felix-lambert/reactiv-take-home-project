import {createProductDetailsViewModel} from '@features/product-details/viewModels/productDetails.viewModel';
import {
  findInitialVariant,
  buildInitialOptions,
  findSelectedVariant,
  computeUnavailableValues,
} from '@features/product-details/stores/variantSelection';
import {mockProduct, mockVariantBlackS, mockVariantWhiteM} from '@tests/fixtures';

describe('createProductDetailsViewModel', () => {
  it('enables add when variant is available', () => {
    const vm = createProductDetailsViewModel({
      selectedVariant: mockVariantBlackS,
      quantityInCart: 0,
      addedFeedback: false,
      options: mockProduct.options,
    });

    expect(vm.canAdd).toBe(true);
    expect(vm.buttonTitle).toBe('Add to Cart');
    expect(vm.buttonDisabled).toBe(false);
    expect(vm.buttonHint).toBe('Adds the selected variant to your cart');
  });

  it('disables add when variant is unavailable', () => {
    const vm = createProductDetailsViewModel({
      selectedVariant: mockVariantWhiteM,
      quantityInCart: 0,
      addedFeedback: false,
      options: mockProduct.options,
    });

    expect(vm.canAdd).toBe(false);
    expect(vm.buttonDisabled).toBe(true);
    expect(vm.showUnavailableBanner).toBe(true);
    expect(vm.buttonHint).toBe('Select an available variant first');
  });

  it('disables add when no variant selected', () => {
    const vm = createProductDetailsViewModel({
      selectedVariant: null,
      quantityInCart: 0,
      addedFeedback: false,
      options: mockProduct.options,
    });

    expect(vm.canAdd).toBe(false);
    expect(vm.buttonDisabled).toBe(true);
  });

  it('shows feedback state after adding', () => {
    const vm = createProductDetailsViewModel({
      selectedVariant: mockVariantBlackS,
      quantityInCart: 1,
      addedFeedback: true,
      options: mockProduct.options,
    });

    expect(vm.buttonTitle).toBe('\u2713 Added to Cart');
    expect(vm.buttonDisabled).toBe(true);
    expect(vm.inCartText).toBe('1 in cart');
  });

  it('hides options when single trivial option', () => {
    const trivialOptions = [{id: '1', name: 'Title', values: ['Default Title']}];
    const vm = createProductDetailsViewModel({
      selectedVariant: mockVariantBlackS,
      quantityInCart: 0,
      addedFeedback: false,
      options: trivialOptions,
    });

    expect(vm.showOptions).toBe(false);
  });

  it('shows options for non-trivial options', () => {
    const vm = createProductDetailsViewModel({
      selectedVariant: mockVariantBlackS,
      quantityInCart: 0,
      addedFeedback: false,
      options: mockProduct.options,
    });

    expect(vm.showOptions).toBe(true);
  });

  it('returns null inCartText when quantity is 0', () => {
    const vm = createProductDetailsViewModel({
      selectedVariant: mockVariantBlackS,
      quantityInCart: 0,
      addedFeedback: false,
      options: mockProduct.options,
    });

    expect(vm.inCartText).toBeNull();
  });
});

describe('findInitialVariant', () => {
  it('returns the first available variant', () => {
    const result = findInitialVariant(mockProduct.variants);
    expect(result?.id).toBe(mockVariantBlackS.id);
  });

  it('falls back to the first variant when none are available', () => {
    const allUnavailable = mockProduct.variants.map(v => ({
      ...v,
      availableForSale: false,
    }));
    const result = findInitialVariant(allUnavailable);
    expect(result?.id).toBe(allUnavailable[0].id);
  });

  it('returns undefined for empty array', () => {
    expect(findInitialVariant([])).toBeUndefined();
  });
});

describe('buildInitialOptions', () => {
  it('builds options record from variant selectedOptions', () => {
    const options = buildInitialOptions(mockVariantBlackS);
    expect(options).toEqual({Color: 'Black', Size: 'S'});
  });

  it('returns empty record when variant is undefined', () => {
    expect(buildInitialOptions(undefined)).toEqual({});
  });
});

describe('findSelectedVariant', () => {
  it('finds matching variant for given options', () => {
    const result = findSelectedVariant(mockProduct.variants, {
      Color: 'Black',
      Size: 'S',
    });
    expect(result?.id).toBe(mockVariantBlackS.id);
  });

  it('returns null when no variant matches', () => {
    const result = findSelectedVariant(mockProduct.variants, {
      Color: 'Black',
      Size: 'XL',
    });
    expect(result).toBeNull();
  });
});

describe('computeUnavailableValues', () => {
  it('marks unavailable variant option values', () => {
    const unavailable = computeUnavailableValues(
      'Size',
      mockProduct,
      {Color: 'White', Size: 'M'},
    );
    // White/M is unavailable in fixtures
    expect(unavailable.has('M')).toBe(true);
  });

  it('returns empty set for unknown option name', () => {
    const result = computeUnavailableValues(
      'Material',
      mockProduct,
      {Color: 'Black', Size: 'S'},
    );
    expect(result.size).toBe(0);
  });
});
