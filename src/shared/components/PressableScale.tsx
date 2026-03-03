import React, {useCallback, useRef} from 'react';
import {Animated, Pressable, type ViewStyle} from 'react-native';
import type {PressableScaleProps} from '@shared/components/PressableScale.types';
import {
  PRESS_SPRING_SPEED_IN,
  PRESS_SPRING_SPEED_OUT,
  PRESS_SPRING_BOUNCINESS,
} from '@shared/constants';

export function PressableScale({
  children,
  style,
  activeScale = 0.97,
  ...props
}: PressableScaleProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: activeScale,
      useNativeDriver: true,
      speed: PRESS_SPRING_SPEED_IN,
      bounciness: 0,
    }).start();
  }, [scaleAnim, activeScale]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: PRESS_SPRING_SPEED_OUT,
      bounciness: PRESS_SPRING_BOUNCINESS,
    }).start();
  }, [scaleAnim]);

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...props}>
      <Animated.View style={[style as ViewStyle, {transform: [{scale: scaleAnim}]}]}>
        {children as React.ReactNode}
      </Animated.View>
    </Pressable>
  );
}
