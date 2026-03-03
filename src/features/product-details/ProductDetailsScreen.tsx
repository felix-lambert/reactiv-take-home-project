import React, {useCallback, useEffect} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {ProductDetailsScreenProps} from '@shared/types';
import type {ProductDetailsContentProps} from '@features/product-details/ProductDetailsScreen.types';
import {useProduct} from '@features/products/hooks/useProduct';
import {useTemporaryFlag} from '@shared/hooks/useTemporaryFlag';
import {Button, ErrorDisplay, OptionSelector, PriceDisplay} from '@shared/components';
import {DetailsSkeleton} from '@features/product-details/components/DetailsSkeleton';
import {createProductDetailsViewModel} from '@features/product-details/viewModels/productDetails.viewModel';
import {useCartStore} from '@features/cart/stores/cartStore';
import {selectQuantityByVariantId} from '@features/cart/stores/cartStore.selectors';
import {useVariantSelection} from '@features/product-details/hooks/useVariantSelection';
import {ImageGallery} from '@features/product-details/components/ImageGallery';
import {MESSAGES, LABELS, FEEDBACK_DURATION_MS} from '@shared/constants';
import {colors, spacing, radii, compositeStyles, typography} from '@shared/theme';

export function ProductDetailsScreen({
  route,
  navigation,
}: ProductDetailsScreenProps) {
  const {productId} = route.params;
  const {product, isLoading, isError, error, refetch} = useProduct(productId);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    if (product?.title) {
      navigation.setOptions({title: product.title});
    }
  }, [navigation, product?.title]);

  if (isLoading && !product) {
    return (
      <View style={styles.container}>
        <DetailsSkeleton />
      </View>
    );
  }

  if (isError && !product) {
    return (
      <View style={styles.container}>
        <ErrorDisplay
          message={error?.message ?? MESSAGES.UNABLE_TO_LOAD_PRODUCT}
          onRetry={refetch}
        />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.container}>
        <ErrorDisplay message={MESSAGES.PRODUCT_NOT_FOUND} />
      </View>
    );
  }

  return <ProductDetailsContent product={product} addItem={addItem} />;
}

function ProductDetailsContent({
  product,
  addItem,
}: ProductDetailsContentProps) {
  const insets = useSafeAreaInsets();
  const {selectedOptions, selectedVariant, selectOption, unavailableValues} =
    useVariantSelection(product);
  const [addedFeedback, activateFeedback] = useTemporaryFlag(FEEDBACK_DURATION_MS);

  const quantityInCart = useCartStore((s) =>
    selectedVariant ? selectQuantityByVariantId(s, selectedVariant.id) : 0,
  );

  const handleAddToCart = useCallback(() => {
    if (!selectedVariant) {
      return;
    }
    addItem(product, selectedVariant);
    activateFeedback();
  }, [addItem, product, selectedVariant, activateFeedback]);

  const vm = createProductDetailsViewModel({
    selectedVariant,
    quantityInCart,
    addedFeedback,
    options: product.options,
  });

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <ImageGallery images={product.images} productTitle={product.title} />

        <View style={styles.info}>
          <Text style={styles.vendor}>{product.vendor}</Text>
          <Text
            style={styles.title}
            accessibilityRole="header">
            {product.title}
          </Text>

          {selectedVariant && (
            <View style={styles.priceContainer}>
              <PriceDisplay
                price={selectedVariant.price}
                compareAtPrice={selectedVariant.compareAtPrice}
                size="large"
              />
            </View>
          )}

          <Text style={styles.shippingNote}>
            {MESSAGES.SHIPPING_NOTE}
          </Text>

          {vm.showOptions && (
            <View style={styles.optionsContainer}>
              {product.options.map((option) => (
                <OptionSelector
                  key={option.id}
                  label={option.name}
                  options={option.values}
                  selectedValue={selectedOptions[option.name] ?? ''}
                  onSelect={(value) => selectOption(option.name, value)}
                  disabledValues={unavailableValues(option.name)}
                />
              ))}
            </View>
          )}

          {vm.showUnavailableBanner && (
            <View
              style={styles.unavailableBanner}
              accessibilityRole="alert"
              accessibilityLiveRegion="assertive">
              <Text style={styles.unavailableText}>
                {MESSAGES.VARIANT_UNAVAILABLE}
              </Text>
            </View>
          )}

          {vm.inCartText && (
            <View
              style={styles.inCartBanner}
              accessibilityLiveRegion="polite">
              <Text style={styles.inCartText}>
                {vm.inCartText}
              </Text>
            </View>
          )}

          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionHeader}>{LABELS.DESCRIPTION}</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {product.tags.length > 0 && (
            <View
              style={styles.tagsContainer}
              accessibilityRole="list"
              accessibilityLabel="Product tags">
              {product.tags.map((tag) => (
                <View key={tag} style={styles.tag} accessibilityRole="text">
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={[styles.footer, {paddingBottom: Math.max(insets.bottom, spacing.lg)}]}>
        <Button
          title={vm.buttonTitle}
          onPress={handleAddToCart}
          disabled={vm.buttonDisabled}
          accessibilityHint={vm.buttonHint}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  info: {
    padding: spacing.lg,
    gap: spacing.xs,
  },
  vendor: {
    ...compositeStyles.vendor,
  },
  title: {
    ...typography.largeTitle,
    color: colors.textPrimary,
  },
  priceContainer: {
    marginTop: spacing.sm,
  },
  shippingNote: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  optionsContainer: {
    marginTop: spacing.xl,
    gap: spacing.lg,
  },
  unavailableBanner: {
    marginTop: spacing.md,
    backgroundColor: colors.errorBackground,
    padding: spacing.md,
    borderRadius: radii.sm,
  },
  unavailableText: {
    ...typography.subhead,
    color: colors.error,
    fontWeight: '500',
  },
  inCartBanner: {
    marginTop: spacing.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radii.sm,
    alignItems: 'center',
  },
  inCartText: {
    ...typography.subhead,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  descriptionContainer: {
    marginTop: spacing.xxl,
  },
  descriptionHeader: {
    ...typography.headline,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  tag: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  tagText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
});
