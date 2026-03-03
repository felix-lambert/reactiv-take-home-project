import {useCartStore} from '@features/cart/stores/cartStore';
import {selectCartSummary, selectCartItemCount} from '@features/cart/stores/cartStore.selectors';
import {mockProduct, mockVariantBlackS, mockVariantWhiteM} from '@tests/fixtures';

beforeEach(() => {
  useCartStore.setState({items: []});
});

describe('cartStore', () => {
  describe('addItem', () => {
    it('adds a new item with quantity 1', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);

      const {items} = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].variantId).toBe(mockVariantBlackS.id);
      expect(items[0].quantity).toBe(1);
      expect(items[0].productTitle).toBe(mockProduct.title);
    });

    it('increments quantity when adding the same variant', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);

      const {items} = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(2);
    });

    it('adds different variants as separate items', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantWhiteM);

      const {items} = useCartStore.getState();
      expect(items).toHaveLength(2);
    });
  });

  describe('removeItem', () => {
    it('removes an item by variant id', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantWhiteM);

      useCartStore.getState().removeItem(mockVariantBlackS.id);

      const {items} = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].variantId).toBe(mockVariantWhiteM.id);
    });
  });

  describe('updateQuantity', () => {
    it('sets specific quantity', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().updateQuantity(mockVariantBlackS.id, 5);

      expect(useCartStore.getState().items[0].quantity).toBe(5);
    });

    it('removes item when quantity is set to 0', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().updateQuantity(mockVariantBlackS.id, 0);

      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  describe('incrementQuantity', () => {
    it('increases quantity by 1', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().incrementQuantity(mockVariantBlackS.id);

      expect(useCartStore.getState().items[0].quantity).toBe(2);
    });
  });

  describe('decrementQuantity', () => {
    it('decreases quantity by 1', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().decrementQuantity(mockVariantBlackS.id);

      expect(useCartStore.getState().items[0].quantity).toBe(1);
    });

    it('removes item when quantity reaches 0', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().decrementQuantity(mockVariantBlackS.id);

      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  describe('clearCart', () => {
    it('removes all items', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantWhiteM);
      useCartStore.getState().clearCart();

      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });
});

describe('selectors', () => {
  describe('selectCartSummary', () => {
    it('returns zero for empty cart', () => {
      const summary = selectCartSummary({items: []});
      expect(summary.subtotal).toBe(0);
      expect(summary.totalItems).toBe(0);
    });

    it('computes subtotal and item count correctly', () => {
      const items = [
        {
          variantId: '1',
          productId: 'p1',
          productTitle: 'Test',
          variantTitle: 'S',
          price: {amount: '10.00', currencyCode: 'CAD'},
          compareAtPrice: null,
          quantity: 3,
          imageUrl: '',
        },
        {
          variantId: '2',
          productId: 'p1',
          productTitle: 'Test',
          variantTitle: 'M',
          price: {amount: '15.00', currencyCode: 'CAD'},
          compareAtPrice: null,
          quantity: 2,
          imageUrl: '',
        },
      ];

      const summary = selectCartSummary({items});
      expect(summary.subtotal).toBe(60.0);
      expect(summary.totalItems).toBe(5);
      expect(summary.currencyCode).toBe('CAD');
    });
  });

  describe('selectCartItemCount', () => {
    it('returns total quantity across all items', () => {
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantBlackS);
      useCartStore.getState().addItem(mockProduct, mockVariantWhiteM);

      const count = selectCartItemCount(useCartStore.getState());
      expect(count).toBe(3);
    });
  });
});
