import React, {useEffect, useRef} from 'react';
import {Animated} from 'react-native';
import {colors, radii} from '@shared/theme';
import {SKELETON_PULSE_DURATION_MS, SKELETON_OPACITY_MIN} from '@shared/constants';
import type {SkeletonPulseProps} from './SkeletonPulse.types';

export function SkeletonPulse({
  width,
  height = 16,
  borderRadius = radii.sm,
  style,
}: SkeletonPulseProps) {
  const opacity = useRef(new Animated.Value(SKELETON_OPACITY_MIN)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: SKELETON_PULSE_DURATION_MS,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: SKELETON_OPACITY_MIN,
          duration: SKELETON_PULSE_DURATION_MS,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width: width as number | undefined,
          height,
          borderRadius,
          backgroundColor: colors.skeleton,
          opacity,
        },
        style,
      ]}
    />
  );
}
