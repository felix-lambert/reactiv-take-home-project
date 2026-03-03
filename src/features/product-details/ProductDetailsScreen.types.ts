import type {Product} from '@shared/types';
import type {CartStore} from '@features/cart/stores/cartStore.types';

export interface ProductDetailsContentProps {
  product: Product;
  addItem: CartStore['addItem'];
}
