import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {PressableScale} from '@shared/components/PressableScale';
import type {QuantityStepperProps} from '@shared/components/QuantityStepper.types';
import {colors, spacing, radii, opacity, typography} from '@shared/theme';
import {createQuantityStepperViewModel} from '@shared/components/QuantityStepper.viewModel';
import {LABELS} from '@shared/constants';

export function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  minQuantity = 0,
}: QuantityStepperProps) {
  const vm = createQuantityStepperViewModel(quantity, minQuantity);

  return (
    <View
      style={styles.container}
      accessibilityRole="adjustable"
      accessibilityLabel={`Quantity: ${quantity}`}
      accessibilityValue={{min: minQuantity, now: quantity, text: `${quantity}`}}>
      <PressableScale
        onPress={onDecrement}
        disabled={!vm.canDecrement}
        style={[styles.button, !vm.canDecrement && styles.buttonDisabled]}
        accessibilityLabel={vm.decrementLabel}
        accessibilityRole="button"
        accessibilityState={{disabled: !vm.canDecrement}}>
        <Text style={[styles.buttonText, !vm.canDecrement && styles.buttonTextDisabled]}>
          −
        </Text>
      </PressableScale>

      <View style={styles.countContainer}>
        <Text
          style={styles.count}
          accessibilityLabel={`Quantity: ${quantity}`}>
          {quantity}
        </Text>
      </View>

      <PressableScale
        onPress={onIncrement}
        style={styles.button}
        accessibilityLabel={LABELS.INCREASE_QUANTITY}
        accessibilityRole="button">
        <Text style={styles.buttonText}>+</Text>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: opacity.subtle,
  },
  buttonText: {
    ...typography.headline,
    color: colors.textPrimary,
    fontSize: 20,
  },
  buttonTextDisabled: {
    color: colors.textTertiary,
  },
  countContainer: {
    minWidth: 32,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  count: {
    ...typography.headline,
    color: colors.textPrimary,
  },
});
