import {useQuery, useQueryClient} from '@tanstack/react-query';
import {useEffect} from 'react';
import {AppState, type AppStateStatus} from 'react-native';
import {fetchProducts, persistProducts, loadCachedProducts} from '@shared/api';
import type {Product} from '@shared/types';

const PRODUCTS_QUERY_KEY = ['products'] as const;

export function useProducts() {
  const client = useQueryClient();

  useEffect(() => {
    loadCachedProducts().then((cached) => {
      if (cached && !client.getQueryData(PRODUCTS_QUERY_KEY)) {
        client.setQueryData(PRODUCTS_QUERY_KEY, cached);
      }
    });
  }, [client]);

  const query = useQuery<Product[], Error>({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn: async () => {
      const products = await fetchProducts();
      await persistProducts(products);
      return products;
    },
  });

  useEffect(() => {
    const handleAppState = (nextState: AppStateStatus) => {
      if (nextState === 'active') {
        client.invalidateQueries({queryKey: PRODUCTS_QUERY_KEY});
      }
    };

    const sub = AppState.addEventListener('change', handleAppState);
    return () => sub.remove();
  }, [client]);

  return query;
}
