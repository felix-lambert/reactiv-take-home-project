import React from 'react';
import {StyleSheet, View} from 'react-native';
import {SkeletonPulse} from '@shared/components/SkeletonPulse';
import {radii, spacing} from '@shared/theme';

export function DetailsSkeleton() {
  return (
    <View
      style={styles.container}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading product details"
      accessibilityState={{busy: true}}>
      <SkeletonPulse height={360} borderRadius={0} />
      <View style={styles.content}>
        <SkeletonPulse width="80%" height={22} />
        <SkeletonPulse width="30%" height={18} style={styles.priceRow} />
        <SkeletonPulse width="100%" height={60} style={styles.descriptionRow} />
        <SkeletonPulse width="50%" height={14} style={styles.descriptionRow} />
        <View style={styles.optionsRow}>
          <SkeletonPulse width={60} height={36} borderRadius={radii.sm} />
          <SkeletonPulse width={60} height={36} borderRadius={radii.sm} />
          <SkeletonPulse width={60} height={36} borderRadius={radii.sm} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
  },
  priceRow: {
    marginTop: spacing.md,
  },
  descriptionRow: {
    marginTop: spacing.xl,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
});
