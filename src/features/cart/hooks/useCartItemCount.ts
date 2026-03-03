import { useMemo } from 'react';
import { useCartStore } from '@features/cart/stores/cartStore';
import { selectCartItemCount } from '@features/cart/stores/cartStore.selectors';

export function useCartItemCount() {
  const items = useCartStore(s => s.items);
  return useMemo(() => selectCartItemCount({ items }), [items]);
}
