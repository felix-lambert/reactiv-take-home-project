import type { Money } from '@shared/types';

const CURRENCY_SYMBOLS: Record<string, string> = {
  CAD: '$',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export function formatMoney(money: Money): string {
  const symbol = CURRENCY_SYMBOLS[money.currencyCode] ?? money.currencyCode;
  const amount = parseFloat(money.amount);

  if (isNaN(amount)) {
    return `${symbol}0.00`;
  }

  return `${symbol}${amount.toFixed(2)}`;
}

export function moneyToNumber(money: Money): number {
  return parseFloat(money.amount) || 0;
}

export function formatCurrencyValue(
  value: number,
  currencyCode: string,
): string {
  return formatMoney({ amount: value.toFixed(2), currencyCode });
}

export function hasDiscount(
  price: Money,
  compareAtPrice: Money | null,
): boolean {
  if (!compareAtPrice) {
    return false;
  }
  const priceVal = moneyToNumber(price);
  const compareVal = moneyToNumber(compareAtPrice);
  return compareVal > 0 && compareVal > priceVal;
}

export function discountPercentage(
  price: Money,
  compareAtPrice: Money,
): number {
  const priceVal = moneyToNumber(price);
  const compareVal = moneyToNumber(compareAtPrice);
  if (compareVal <= 0) {
    return 0;
  }
  return Math.round(((compareVal - priceVal) / compareVal) * 100);
}
