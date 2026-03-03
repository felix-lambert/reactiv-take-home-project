import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, radii, typography} from '@shared/theme';
import {formatBadgeLabel} from '@shared/components/Badge.viewModel';
import type {BadgeProps} from '@shared/components/Badge.types';

export function Badge({count}: BadgeProps) {
  if (count <= 0) {
    return null;
  }

  const label = formatBadgeLabel(count);

  return (
    <View
      style={styles.container}
      accessibilityLabel={`${count} items in cart`}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: radii.full,
    backgroundColor: colors.error,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  text: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textInverse,
    fontSize: 11,
  },
});
