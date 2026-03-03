import React, {useCallback} from 'react';
import {StyleSheet, View, RefreshControl} from 'react-native';
import {FlashList} from '@shopify/flash-list';
import type {CatalogScreenProps, Product} from '@shared/types';
import {useProducts} from '@features/products/hooks/useProducts';
import {EmptyState, ErrorDisplay} from '@shared/components';
import {CatalogSkeleton} from '@features/catalog/components/CatalogSkeleton';
import {ProductCard} from '@features/catalog/components/ProductCard';
import {MESSAGES} from '@shared/constants';
import {colors, spacing} from '@shared/theme';

const NUM_COLUMNS = 2;

function keyExtractor(item: Product) {
  return item.id;
}

export function CatalogScreen({navigation}: CatalogScreenProps) {
  const {data: products, isLoading, isError, error, refetch, isRefetching} = useProducts();

  const handleProductPress = useCallback(
    (productId: string) => {
      navigation.navigate('ProductDetails', {productId});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: Product}) => (
      <View style={styles.cardWrapper}>
        <ProductCard product={item} onPress={handleProductPress} />
      </View>
    ),
    [handleProductPress],
  );

  if (isLoading && !products) {
    return (
      <View style={styles.container}>
        <CatalogSkeleton />
      </View>
    );
  }

  if (!isLoading && products?.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="🏪"
          title={MESSAGES.EMPTY_CATALOG_TITLE}
          message={MESSAGES.EMPTY_CATALOG_MESSAGE}
        />
      </View>
    );
  }

  if (isError && !products) {
    return (
      <View style={styles.container}>
        <ErrorDisplay
          message={error?.message ?? MESSAGES.UNABLE_TO_LOAD_PRODUCTS}
          onRetry={refetch}
        />
      </View>
    );
  }

  return (
    <FlashList
      data={products}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      numColumns={NUM_COLUMNS}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={refetch}
          tintColor={colors.textTertiary}
        />
      }
      accessibilityRole="list"
      accessibilityLabel="Product catalog"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  cardWrapper: {
    flex: 1,
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.md,
  },
});
