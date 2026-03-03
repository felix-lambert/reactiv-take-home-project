import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {PressableScale} from '@shared/components/PressableScale';
import type {OptionSelectorProps} from '@shared/components/OptionSelector.types';
import {colors, spacing, radii, opacity, typography} from '@shared/theme';

export function OptionSelector({
  label,
  options,
  selectedValue,
  onSelect,
  disabledValues,
}: OptionSelectorProps) {
  return (
    <View style={styles.container} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.optionsRow}>
        {options.map((value) => {
          const isSelected = value === selectedValue;
          const isDisabled = disabledValues?.has(value) ?? false;

          return (
            <PressableScale
              key={value}
              onPress={() => onSelect(value)}
              disabled={isDisabled}
              style={[
                styles.option,
                isSelected && styles.optionSelected,
                isDisabled && styles.optionDisabled,
              ]}
              accessibilityRole="radio"
              accessibilityState={{selected: isSelected, disabled: isDisabled}}
              accessibilityLabel={`${label}: ${value}${isDisabled ? ', unavailable' : ''}`}>
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                  isDisabled && styles.optionTextDisabled,
                ]}>
                {value}
              </Text>
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  label: {
    ...typography.subhead,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  option: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
  },
  optionSelected: {
    borderColor: colors.borderFocused,
    backgroundColor: colors.primary,
  },
  optionDisabled: {
    opacity: opacity.dimmed,
  },
  optionText: {
    ...typography.subhead,
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: colors.textInverse,
    fontWeight: '600',
  },
  optionTextDisabled: {
    color: colors.textTertiary,
  },
});
