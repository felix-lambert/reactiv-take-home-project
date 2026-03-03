import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {PressableScale} from '@shared/components/PressableScale';
import {Badge} from '@shared/components/Badge';
import {useCartItemCount} from '@features/cart/hooks/useCartItemCount';
import type {CartIconProps} from '@features/cart/components/CartIcon.types';

export function CartIcon({onPress}: CartIconProps) {
  const count = useCartItemCount();

  return (
    <PressableScale
      onPress={onPress}
      style={styles.container}
      accessibilityLabel={`Cart${count > 0 ? `, ${count} items` : ', empty'}`}
      accessibilityRole="button"
      accessibilityHint="Opens your shopping cart">
      <View importantForAccessibility="no-hide-descendants" accessible={false}>
        <Text style={styles.icon}>🛒</Text>
        <Badge count={count} />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 4,
  },
  icon: {
    fontSize: 22,
  },
});
