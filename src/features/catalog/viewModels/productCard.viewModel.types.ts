import type {Money} from '@shared/types';

export interface ProductCardViewModel {
  imageUrl: string;
  title: string;
  vendor: string;
  price: Money;
  compareAtPrice: Money | null;
  showFromPrefix: boolean;
  badge: 'sale' | 'soldOut' | null;
  isSoldOut: boolean;
  accessibilityLabel: string;
}
