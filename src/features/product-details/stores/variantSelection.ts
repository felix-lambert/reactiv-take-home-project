import type {Product, Variant} from '@shared/types';

export function findInitialVariant(variants: Variant[]): Variant | undefined {
  return variants.find(v => v.availableForSale) ?? variants[0];
}

export function buildInitialOptions(
  variant: Variant | undefined,
): Record<string, string> {
  const options: Record<string, string> = {};
  if (variant) {
    for (const opt of variant.selectedOptions) {
      options[opt.name] = opt.value;
    }
  }
  return options;
}

export function findSelectedVariant(
  variants: Variant[],
  selectedOptions: Record<string, string>,
): Variant | null {
  return (
    variants.find(v =>
      v.selectedOptions.every(opt => selectedOptions[opt.name] === opt.value),
    ) ?? null
  );
}

export function computeUnavailableValues(
  optionName: string,
  product: Pick<Product, 'options' | 'variants'>,
  selectedOptions: Record<string, string>,
): Set<string> {
  const unavailable = new Set<string>();
  const option = product.options.find(o => o.name === optionName);
  if (!option) {
    return unavailable;
  }

  for (const value of option.values) {
    const hypothetical = {...selectedOptions, [optionName]: value};
    const matchingVariant = findSelectedVariant(product.variants, hypothetical);
    if (matchingVariant && !matchingVariant.availableForSale) {
      unavailable.add(value);
    }
  }

  return unavailable;
}
