import type {Product} from '@shared/types';
import {PRODUCTS_URL, REQUEST_TIMEOUT_MS} from '@shared/constants';
import {httpError, toNetworkError} from './NetworkError';

export async function fetchProducts(): Promise<Product[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(PRODUCTS_URL, {signal: controller.signal});

    if (!response.ok) {
      throw httpError(response.status);
    }

    const data: Product[] = await response.json();
    return data;
  } catch (error) {
    throw toNetworkError(error);
  } finally {
    clearTimeout(timeout);
  }
}
