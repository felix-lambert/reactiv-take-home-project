import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useCartSummary} from '@features/cart/hooks/useCartSummary';
import {formatCurrencyValue} from '@shared/viewModels/money.viewModel';
import {formatItemCount} from '@features/cart/viewModels/cartLineItem.viewModel';
import {colors, spacing, typography} from '@shared/theme';

export function CartSummaryFooter() {
  const {subtotal, totalItems, currencyCode} = useCartSummary();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, {paddingBottom: Math.max(insets.bottom, spacing.lg)}]}
      accessibilityRole="summary"
      accessibilityLiveRegion="polite">
      <View style={styles.row}>
        <Text style={styles.label}>
          Subtotal ({formatItemCount(totalItems)})
        </Text>
        <Text style={styles.value}>
          {formatCurrencyValue(subtotal, currencyCode)}
        </Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text
          style={styles.totalValue}
          accessibilityLabel={`Total: ${formatCurrencyValue(subtotal, currencyCode)}`}>
          {formatCurrencyValue(subtotal, currencyCode)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    backgroundColor: colors.surfaceElevated,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...typography.body,
    color: colors.textSecondary,
  },
  value: {
    ...typography.body,
    color: colors.textPrimary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  totalLabel: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  totalValue: {
    ...typography.title,
    color: colors.textPrimary,
  },
});
