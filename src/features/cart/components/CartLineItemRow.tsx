import React, {memo, useCallback} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NetworkImage} from '@shared/components/NetworkImage';
import {QuantityStepper} from '@shared/components/QuantityStepper';
import type {CartLineItemRowProps} from '@features/cart/components/CartLineItemRow.types';
import {formatMoney} from '@shared/viewModels/money.viewModel';
import {createCartLineItemViewModel} from '@features/cart/viewModels/cartLineItem.viewModel';
import {colors, spacing, radii, typography} from '@shared/theme';

export const CartLineItemRow = memo(function CartLineItemRow({
  item,
  onIncrement,
  onDecrement,
}: CartLineItemRowProps) {
  const vm = createCartLineItemViewModel(item);

  const handleIncrement = useCallback(
    () => onIncrement(item.variantId),
    [item.variantId, onIncrement],
  );

  const handleDecrement = useCallback(
    () => onDecrement(item.variantId),
    [item.variantId, onDecrement],
  );

  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityRole="summary"
      accessibilityLabel={`${item.productTitle}, ${item.variantTitle}, quantity ${item.quantity}`}>
      <NetworkImage
        uri={item.imageUrl}
        style={styles.image}
        accessibilityLabel={`${item.productTitle} image`}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {item.productTitle}
            </Text>
            <Text style={styles.variant} numberOfLines={1}>
              {item.variantTitle}
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <QuantityStepper
            quantity={item.quantity}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
          <Text
            style={styles.lineTotal}
            accessibilityLabel={vm.lineTotalAccessibilityLabel}>
            {formatMoney(vm.lineTotal)}
          </Text>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.surfaceElevated,
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: radii.md,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleContainer: {
    flex: 1,
    gap: spacing.xxs,
  },
  title: {
    ...typography.subhead,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  variant: {
    ...typography.footnote,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  lineTotal: {
    ...typography.headline,
    color: colors.textPrimary,
  },
});
