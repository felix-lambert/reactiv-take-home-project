import React from 'react';
import {StyleSheet, View} from 'react-native';
import {SkeletonPulse} from '@shared/components/SkeletonPulse';
import {radii, spacing} from '@shared/theme';

function ProductCardSkeleton() {
  return (
    <View style={styles.card}>
      <SkeletonPulse height={180} borderRadius={radii.md} style={styles.image} />
      <View style={styles.content}>
        <SkeletonPulse width="70%" height={14} />
        <SkeletonPulse width="40%" height={12} style={styles.spacer} />
        <SkeletonPulse width="30%" height={14} style={styles.spacer} />
      </View>
    </View>
  );
}

export function CatalogSkeleton() {
  return (
    <View
      style={styles.catalog}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading products"
      accessibilityState={{busy: true}}>
      <View style={styles.row}>
        <ProductCardSkeleton />
        <ProductCardSkeleton />
      </View>
      <View style={styles.row}>
        <ProductCardSkeleton />
        <ProductCardSkeleton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: spacing.sm,
  },
  image: {
    width: '100%',
  },
  content: {
    gap: spacing.xs,
  },
  spacer: {
    marginTop: spacing.xs,
  },
  catalog: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
