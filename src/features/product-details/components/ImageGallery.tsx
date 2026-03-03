import React, {useState, useCallback, useRef} from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  View,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import {NetworkImage} from '@shared/components/NetworkImage';
import type {ImageGalleryProps} from '@features/product-details/components/ImageGallery.types';
import {colors, spacing, radii} from '@shared/theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

export function ImageGallery({images, productTitle}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(
        event.nativeEvent.contentOffset.x / SCREEN_WIDTH,
      );
      setActiveIndex(index);
    },
    [],
  );

  if (images.length === 0) {
    return (
      <View style={styles.placeholder}>
        <NetworkImage uri="" style={styles.image} />
      </View>
    );
  }

  return (
    <View>
      <FlatList
        ref={flatListRef}
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        accessibilityRole="list"
        accessibilityLabel={`${productTitle} images`}
        accessibilityHint="Swipe left or right to view more images"
        renderItem={({item, index}) => (
          <NetworkImage
            uri={item.url}
            style={styles.image}
            accessibilityLabel={`${productTitle}, image ${index + 1} of ${images.length}`}
          />
        )}
      />
      {images.length > 1 && (
        <View
          style={styles.pagination}
          accessible={false}
          importantForAccessibility="no-hide-descendants">
          {images.map((img, index) => (
            <View
              key={img.id}
              style={[
                styles.dot,
                index === activeIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    width: SCREEN_WIDTH,
    aspectRatio: 1,
    backgroundColor: colors.surface,
  },
  image: {
    width: SCREEN_WIDTH,
    aspectRatio: 1,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: radii.full,
    backgroundColor: colors.border,
  },
  dotActive: {
    backgroundColor: colors.textPrimary,
    width: 8,
    height: 8,
  },
});
