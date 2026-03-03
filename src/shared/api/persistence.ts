import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Product} from '@shared/types';
import {
  PRODUCTS_CACHE_KEY,
  PRODUCTS_CACHE_TIMESTAMP_KEY,
} from '@shared/constants';

export async function persistProducts(products: Product[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(products));
    await AsyncStorage.setItem(PRODUCTS_CACHE_TIMESTAMP_KEY, Date.now().toString());
  } catch {
    // Persistence is best-effort; failing silently is acceptable
  }
}

export async function loadCachedProducts(): Promise<Product[] | null> {
  try {
    const json = await AsyncStorage.getItem(PRODUCTS_CACHE_KEY);
    if (!json) {
      return null;
    }
    return JSON.parse(json) as Product[];
  } catch {
    return null;
  }
}
