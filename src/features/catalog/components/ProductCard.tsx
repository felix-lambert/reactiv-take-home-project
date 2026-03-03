import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {PressableScale} from '@shared/components/PressableScale';
import {NetworkImage} from '@shared/components/NetworkImage';
import {PriceDisplay} from '@shared/components/PriceDisplay';
import type {ProductCardProps} from '@features/catalog/components/ProductCard.types';
import {createProductCardViewModel} from '@features/catalog/viewModels/productCard.viewModel';
import {LABELS} from '@shared/constants';
import {colors, spacing, radii, compositeStyles, shadows, typography} from '@shared/theme';

export const ProductCard = memo(function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  const vm = createProductCardViewModel(product);

  return (
    <PressableScale
      onPress={() => onPress(product.id)}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel={vm.accessibilityLabel}
      accessibilityHint="Opens product details">
      <View style={styles.card}>
        <View>
          <NetworkImage
            uri={vm.imageUrl}
            style={styles.image}
            accessibilityLabel={`${vm.title} product image`}
          />
          {vm.badge && (
            <View style={styles.badgeRow} importantForAccessibility="no-hide-descendants" accessible={false}>
              {vm.badge === 'sale' && (
                <View style={[styles.badge, styles.badgeSale]}>
                  <Text style={styles.badgeText}>{LABELS.SALE}</Text>
                </View>
              )}
              {vm.badge === 'soldOut' && (
                <View style={[styles.badge, styles.badgeSoldOut]}>
                  <Text style={styles.badgeText}>{LABELS.SOLD_OUT}</Text>
                </View>
              )}
            </View>
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.vendor} numberOfLines={1}>
            {vm.vendor}
          </Text>
          <Text style={[styles.title, vm.isSoldOut && styles.titleSoldOut]} numberOfLines={2}>
            {vm.title}
          </Text>
          <View style={styles.priceRow}>
            {vm.showFromPrefix && (
              <Text style={styles.from}>{LABELS.FROM_PREFIX}</Text>
            )}
            <PriceDisplay
              price={vm.price}
              compareAtPrice={vm.compareAtPrice}
              size="small"
            />
          </View>
        </View>
      </View>
    </PressableScale>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radii.md,
    overflow: 'hidden',
    ...shadows.sm,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.surface,
  },
  badgeRow: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    flexDirection: 'row',
    gap: spacing.xs,
  },
  badge: {
    ...compositeStyles.badgeBase,
  },
  badgeSale: {
    backgroundColor: colors.sale,
  },
  badgeSoldOut: {
    backgroundColor: colors.textPrimary,
  },
  badgeText: {
    ...compositeStyles.badgeText,
  },
  content: {
    padding: spacing.md,
    gap: spacing.xxs,
  },
  vendor: {
    ...compositeStyles.vendor,
  },
  title: {
    ...typography.subhead,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  titleSoldOut: {
    color: colors.textSecondary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxs,
  },
  from: {
    ...typography.footnote,
    color: colors.textSecondary,
  },
});
