import { useMemo } from 'react';
import { useCartStore } from '@features/cart/stores/cartStore';
import { selectCartSummary } from '@features/cart/stores/cartStore.selectors';

export function useCartSummary() {
  const items = useCartStore(s => s.items);
  return useMemo(() => selectCartSummary({ items }), [items]);
}
