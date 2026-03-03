import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {CartLineItem} from '@shared/types';
import type {CartStore} from '@features/cart/stores/cartStore.types';
import {buildLineItem} from '@features/cart/stores/cartStore.builders';
import {CART_STORAGE_KEY} from '@shared/constants';

function updateVariant(
  items: CartLineItem[],
  variantId: string,
  updater: (item: CartLineItem) => CartLineItem,
): CartLineItem[] {
  return items.map((i) => (i.variantId === variantId ? updater(i) : i));
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, variant) => {
        const {items} = get();
        const existing = items.find((i) => i.variantId === variant.id);

        if (existing) {
          get().incrementQuantity(variant.id);
        } else {
          set({items: [...items, buildLineItem(product, variant)]});
        }
      },

      removeItem: (variantId) => {
        set({items: get().items.filter((i) => i.variantId !== variantId)});
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }
        set({items: updateVariant(get().items, variantId, (i) => ({...i, quantity}))});
      },

      incrementQuantity: (variantId) => {
        set({items: updateVariant(get().items, variantId, (i) => ({...i, quantity: i.quantity + 1}))});
      },

      decrementQuantity: (variantId) => {
        const item = get().items.find((i) => i.variantId === variantId);
        if (!item) {
          return;
        }
        if (item.quantity <= 1) {
          get().removeItem(variantId);
        } else {
          set({items: updateVariant(get().items, variantId, (i) => ({...i, quantity: i.quantity - 1}))});
        }
      },

      clearCart: () => set({items: []}),
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
