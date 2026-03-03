import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '@shared/components/Button';
import type {EmptyStateProps} from '@shared/components/EmptyState.types';
import {colors, spacing, typography} from '@shared/theme';

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  accessibilityRole = 'text',
}: EmptyStateProps) {
  return (
    <View style={styles.container} accessibilityRole={accessibilityRole}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          variant="secondary"
          style={styles.button}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: 64,
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  button: {
    minWidth: 160,
  },
});
