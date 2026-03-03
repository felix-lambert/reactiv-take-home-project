import type {ProductOption, Variant} from '@shared/types';

export interface ProductDetailsViewModel {
  canAdd: boolean;
  buttonTitle: string;
  buttonDisabled: boolean;
  buttonHint: string;
  showOptions: boolean;
  showUnavailableBanner: boolean;
  inCartText: string | null;
}

export interface ProductDetailsInput {
  selectedVariant: Variant | null;
  quantityInCart: number;
  addedFeedback: boolean;
  options: ProductOption[];
}
