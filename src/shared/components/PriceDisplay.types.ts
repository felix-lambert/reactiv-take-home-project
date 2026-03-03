import type {Money} from '@shared/types';

export type PriceSize = 'small' | 'medium' | 'large';

export interface PriceDisplayProps {
  price: Money;
  compareAtPrice: Money | null;
  size?: PriceSize;
}
