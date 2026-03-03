import type {CartLineItem} from '@shared/types';

export interface CartState {
  items: CartLineItem[];
}

interface CartActions {
  addItem: (product: import('@shared/types').Product, variant: import('@shared/types').Variant) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  incrementQuantity: (variantId: string) => void;
  decrementQuantity: (variantId: string) => void;
  clearCart: () => void;
}

export type CartStore = CartState & CartActions;
