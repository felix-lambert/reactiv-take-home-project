import type {Product, Variant, CartLineItem} from '@shared/types';

export const mockVariantBlackS: Variant = {
  id: 'gid://shopify/ProductVariant/43098641498285',
  title: 'Black / S',
  quantityAvailable: 10,
  availableForSale: true,
  currentlyNotInStock: false,
  price: {amount: '28.96', currencyCode: 'CAD'},
  compareAtPrice: {amount: '45.0', currencyCode: 'CAD'},
  sku: '19958964877259077185',
  selectedOptions: [
    {name: 'Color', value: 'Black'},
    {name: 'Size', value: 'S'},
  ],
  image: {
    id: 'gid://shopify/ProductImage/34359628497069',
    url: 'https://cdn.shopify.com/s/files/1/hoodie-black.jpg',
  },
  product: {
    id: 'gid://shopify/Product/7634433605805',
    handle: 'unisex-hoodie',
    options: [
      {
        id: 'gid://shopify/ProductOption/1',
        name: 'Color',
        values: ['Black', 'White'],
      },
      {
        id: 'gid://shopify/ProductOption/2',
        name: 'Size',
        values: ['S', 'M', 'L'],
      },
    ],
  },
};

export const mockVariantWhiteM: Variant = {
  ...mockVariantBlackS,
  id: 'gid://shopify/ProductVariant/43098641793197',
  title: 'White / M',
  availableForSale: false,
  price: {amount: '28.52', currencyCode: 'CAD'},
  selectedOptions: [
    {name: 'Color', value: 'White'},
    {name: 'Size', value: 'M'},
  ],
  image: {
    id: 'gid://shopify/ProductImage/34359628529837',
    url: 'https://cdn.shopify.com/s/files/1/hoodie-white.jpg',
  },
};

export const mockProduct: Product = {
  id: 'gid://shopify/Product/7634433605805',
  title: 'Unisex Hoodie',
  description: 'A comfortable hoodie.',
  descriptionHtml: '<p>A comfortable hoodie.</p>',
  availableForSale: true,
  handle: 'unisex-hoodie',
  productType: 'Hoodie',
  tags: ['Hoodies', 'Unisex'],
  vendor: 'Printify',
  priceRange: {
    maxVariantPrice: {amount: '32.09', currencyCode: 'CAD'},
    minVariantPrice: {amount: '28.52', currencyCode: 'CAD'},
  },
  compareAtPriceRange: {
    maxVariantPrice: {amount: '45.0', currencyCode: 'CAD'},
    minVariantPrice: {amount: '45.0', currencyCode: 'CAD'},
  },
  images: [
    {
      id: 'gid://shopify/ProductImage/34359628497069',
      url: 'https://cdn.shopify.com/s/files/1/hoodie-black.jpg',
    },
  ],
  options: [
    {
      id: 'gid://shopify/ProductOption/1',
      name: 'Color',
      values: ['Black', 'White'],
    },
    {
      id: 'gid://shopify/ProductOption/2',
      name: 'Size',
      values: ['S', 'M', 'L'],
    },
  ],
  requiresSellingPlan: false,
  onlineStoreUrl: 'https://shop.reactivapp.com/products/unisex-hoodie',
  media: [],
  variants: [mockVariantBlackS, mockVariantWhiteM],
  metafields: [],
  collections: ['all-products', 'hoodies'],
};

export const mockCartItem: CartLineItem = {
  variantId: mockVariantBlackS.id,
  productId: mockProduct.id,
  productTitle: mockProduct.title,
  variantTitle: mockVariantBlackS.title,
  price: mockVariantBlackS.price,
  compareAtPrice: mockVariantBlackS.compareAtPrice,
  quantity: 2,
  imageUrl: mockVariantBlackS.image.url,
};
