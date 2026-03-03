import { useProducts } from '@features/products/hooks/useProducts';
import { selectProductById } from '@features/products/hooks/useProducts.selectors';

export function useProduct(productId: string) {
  const { data: products, ...rest } = useProducts();
  const product = selectProductById(products, productId);

  return { product, ...rest };
}
