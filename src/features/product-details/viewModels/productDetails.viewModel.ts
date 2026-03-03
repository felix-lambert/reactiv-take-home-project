import type {ProductDetailsViewModel, ProductDetailsInput} from '@features/product-details/viewModels/productDetails.viewModel.types';
import {MESSAGES} from '@shared/constants';

export function createProductDetailsViewModel(
  input: ProductDetailsInput,
): ProductDetailsViewModel {
  const {selectedVariant, quantityInCart, addedFeedback, options} = input;

  const canAdd =
    selectedVariant !== null && selectedVariant.availableForSale;

  const hasNonTrivialOptions =
    options.length > 0 &&
    !(options.length === 1 && options[0].values.length === 1);

  const showUnavailableBanner =
    selectedVariant !== null && !selectedVariant.availableForSale;

  const buttonTitle = addedFeedback ? MESSAGES.ADDED_TO_CART : MESSAGES.ADD_TO_CART;
  const buttonHint = canAdd ? MESSAGES.ADD_HINT : MESSAGES.SELECT_VARIANT_HINT;

  return {
    canAdd,
    buttonTitle,
    buttonDisabled: !canAdd || addedFeedback,
    buttonHint,
    showOptions: hasNonTrivialOptions,
    showUnavailableBanner,
    inCartText: quantityInCart > 0 ? `${quantityInCart} in cart` : null,
  };
}
