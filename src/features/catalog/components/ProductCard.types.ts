import type { Product } from '@shared/types';

export interface ProductCardProps {
  product: Product;
  onPress: (productId: string) => void;
}
