import React, {useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {SkeletonPulse} from '@shared/components/SkeletonPulse';
import type {NetworkImageProps} from './NetworkImage.types';
import {colors} from '@shared/theme';

export function NetworkImage({
  uri,
  style,
  imageStyle,
  accessibilityLabel,
}: NetworkImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {(isLoading || hasError) && (
        <SkeletonPulse
          height={undefined}
          borderRadius={0}
          style={StyleSheet.absoluteFill}
        />
      )}
      {!hasError && (
        <Image
          source={{uri}}
          style={[StyleSheet.absoluteFill, imageStyle]}
          resizeMode="cover"
          onLoadEnd={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
          accessible={!!accessibilityLabel}
          accessibilityRole={accessibilityLabel ? 'image' : undefined}
          accessibilityLabel={accessibilityLabel}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
});
