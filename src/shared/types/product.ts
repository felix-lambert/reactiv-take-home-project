export interface Money {
  amount: string;
  currencyCode: string;
}

export interface PriceRange {
  maxVariantPrice: Money;
  minVariantPrice: Money;
}

export interface ProductImage {
  id: string;
  url: string;
  altText?: string | null;
  width?: number;
  height?: number;
}

export interface ProductMedia {
  mediaContentType: 'IMAGE' | 'VIDEO' | 'EXTERNAL_VIDEO' | 'MODEL_3D';
  image: ProductImage;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface VariantProduct {
  id: string;
  handle: string;
  options: ProductOption[];
}

export interface Variant {
  id: string;
  title: string;
  quantityAvailable: number;
  availableForSale: boolean;
  currentlyNotInStock: boolean;
  price: Money;
  compareAtPrice: Money | null;
  sku: string;
  selectedOptions: SelectedOption[];
  image: Pick<ProductImage, 'id' | 'url'>;
  product: VariantProduct;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  handle: string;
  productType: string;
  tags: string[];
  vendor: string;
  priceRange: PriceRange;
  compareAtPriceRange: PriceRange;
  images: Pick<ProductImage, 'id' | 'url'>[];
  options: ProductOption[];
  requiresSellingPlan: boolean;
  onlineStoreUrl: string;
  media: ProductMedia[];
  variants: Variant[];
  metafields: unknown[];
  collections: string[];
}
