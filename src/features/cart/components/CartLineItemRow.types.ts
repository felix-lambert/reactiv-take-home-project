import type {CartLineItem} from '@shared/types';

export interface CartLineItemRowProps {
  item: CartLineItem;
  onIncrement: (variantId: string) => void;
  onDecrement: (variantId: string) => void;
}
