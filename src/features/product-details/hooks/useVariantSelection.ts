import { useState, useMemo, useCallback } from 'react';
import type { Product } from '@shared/types';
import {
  findInitialVariant,
  buildInitialOptions,
  findSelectedVariant,
  computeUnavailableValues,
} from '@features/product-details/stores/variantSelection';

export function useVariantSelection(product: Product) {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(() => buildInitialOptions(findInitialVariant(product.variants)));

  const selectedVariant = useMemo(
    () => findSelectedVariant(product.variants, selectedOptions),
    [product.variants, selectedOptions],
  );

  const selectOption = useCallback((optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  }, []);

  const unavailableValues = useCallback(
    (optionName: string) =>
      computeUnavailableValues(optionName, product, selectedOptions),
    [product, selectedOptions],
  );

  return { selectedOptions, selectedVariant, selectOption, unavailableValues };
}
