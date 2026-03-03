import React, {useCallback} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import type {CartScreenProps, CartLineItem} from '@shared/types';
import {useCartStore} from '@features/cart/stores/cartStore';
import {EmptyState} from '@shared/components/EmptyState';
import {CartLineItemRow} from '@features/cart/components/CartLineItemRow';
import {CartSummaryFooter} from '@features/cart/components/CartSummaryFooter';
import {MESSAGES} from '@shared/constants';
import {colors, spacing} from '@shared/theme';

function keyExtractor(item: CartLineItem) {
  return item.variantId;
}

const SEPARATOR = () => <View style={styles.separator} />;

export function CartScreen({navigation}: CartScreenProps) {
  const items = useCartStore((s) => s.items);
  const incrementQuantity = useCartStore((s) => s.incrementQuantity);
  const decrementQuantity = useCartStore((s) => s.decrementQuantity);

  const handleIncrement = useCallback(
    (variantId: string) => incrementQuantity(variantId),
    [incrementQuantity],
  );

  const handleDecrement = useCallback(
    (variantId: string) => decrementQuantity(variantId),
    [decrementQuantity],
  );

  const renderItem = useCallback(
    ({item}: {item: CartLineItem}) => (
      <CartLineItemRow
        item={item}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />
    ),
    [handleIncrement, handleDecrement],
  );

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="🛒"
          title={MESSAGES.EMPTY_CART_TITLE}
          message={MESSAGES.EMPTY_CART_MESSAGE}
          actionLabel={MESSAGES.BROWSE_PRODUCTS}
          onAction={() => navigation.navigate('Catalog')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={SEPARATOR}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        accessibilityRole="list"
        accessibilityLabel="Cart items"
      />
      <CartSummaryFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
});
