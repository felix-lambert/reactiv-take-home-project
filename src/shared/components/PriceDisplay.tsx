import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {formatMoney} from '@shared/viewModels/money.viewModel';
import {createPriceViewModel} from '@shared/components/PriceDisplay.viewModel';
import type {PriceDisplayProps} from '@shared/components/PriceDisplay.types';
import {colors, spacing, radii, compositeStyles, typography} from '@shared/theme';

export function PriceDisplay({
  price,
  compareAtPrice,
  size = 'medium',
}: PriceDisplayProps) {
  const vm = createPriceViewModel(price, compareAtPrice);
  const sizeStyles = sizeMap[size];

  return (
    <View
      style={styles.container}
      accessibilityRole="text"
      accessibilityLabel={vm.accessibilityLabel}>
      <Text style={[sizeStyles.price, vm.isOnSale && styles.salePrice]}>
        {formatMoney(price)}
      </Text>
      {vm.isOnSale && compareAtPrice && (
        <>
          <Text style={[sizeStyles.compareAt, styles.compareAt]}>
            {formatMoney(compareAtPrice)}
          </Text>
          <View style={styles.badgeContainer}>
            <Text style={styles.discountBadge}>
              {vm.discountLabel}
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  salePrice: {
    color: colors.sale,
  },
  compareAt: {
    textDecorationLine: 'line-through',
    color: colors.textTertiary,
  },
  badgeContainer: {
    flexShrink: 0,
    backgroundColor: colors.sale,
    ...compositeStyles.badgeBase,
    paddingVertical: 1,
  },
  discountBadge: {
    ...compositeStyles.badgeText,
    fontSize: 11,
    lineHeight: 14,
  },
});

const sizeMap = {
  small: StyleSheet.create({
    price: {...typography.footnote, fontWeight: '600'},
    compareAt: {...typography.footnote},
  }),
  medium: StyleSheet.create({
    price: {...typography.callout, fontWeight: '600'},
    compareAt: {...typography.footnote},
  }),
  large: StyleSheet.create({
    price: {...typography.title},
    compareAt: {...typography.callout},
  }),
};
