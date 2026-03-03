import type {Money} from '@shared/types';

export interface CartLineItemViewModel {
  lineTotal: Money;
  lineTotalAccessibilityLabel: string;
}
