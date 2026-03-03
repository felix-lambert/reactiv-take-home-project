import type {Money} from '@shared/types/product';

export interface CartLineItem {
  variantId: string;
  productId: string;
  productTitle: string;
  variantTitle: string;
  price: Money;
  compareAtPrice: Money | null;
  quantity: number;
  imageUrl: string;
}

export interface CartSummary {
  subtotal: number;
  totalItems: number;
  currencyCode: string;
}
