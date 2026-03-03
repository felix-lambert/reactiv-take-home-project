import {
  formatMoney,
  moneyToNumber,
  formatCurrencyValue,
  hasDiscount,
  discountPercentage,
} from '@shared/viewModels/money.viewModel';
import type {Money} from '@shared/types';

describe('formatMoney', () => {
  it('formats CAD correctly', () => {
    expect(formatMoney({amount: '28.96', currencyCode: 'CAD'})).toBe('$28.96');
  });

  it('formats USD correctly', () => {
    expect(formatMoney({amount: '10.00', currencyCode: 'USD'})).toBe('$10.00');
  });

  it('formats EUR correctly', () => {
    expect(formatMoney({amount: '15.50', currencyCode: 'EUR'})).toBe('€15.50');
  });

  it('handles unknown currency codes', () => {
    expect(formatMoney({amount: '100.00', currencyCode: 'JPY'})).toBe(
      'JPY100.00',
    );
  });

  it('handles NaN amounts', () => {
    expect(formatMoney({amount: 'invalid', currencyCode: 'CAD'})).toBe(
      '$0.00',
    );
  });

  it('pads to two decimal places', () => {
    expect(formatMoney({amount: '5', currencyCode: 'CAD'})).toBe('$5.00');
  });
});

describe('moneyToNumber', () => {
  it('converts string amount to number', () => {
    expect(moneyToNumber({amount: '28.96', currencyCode: 'CAD'})).toBe(28.96);
  });

  it('returns 0 for invalid amounts', () => {
    expect(moneyToNumber({amount: 'abc', currencyCode: 'CAD'})).toBe(0);
  });
});

describe('formatCurrencyValue', () => {
  it('formats a numeric value with currency symbol', () => {
    expect(formatCurrencyValue(57.92, 'CAD')).toBe('$57.92');
  });
});

describe('hasDiscount', () => {
  const price: Money = {amount: '28.96', currencyCode: 'CAD'};

  it('returns true when compare-at is higher', () => {
    expect(hasDiscount(price, {amount: '45.0', currencyCode: 'CAD'})).toBe(
      true,
    );
  });

  it('returns false when compareAtPrice is null', () => {
    expect(hasDiscount(price, null)).toBe(false);
  });

  it('returns false when compare-at is 0', () => {
    expect(hasDiscount(price, {amount: '0.0', currencyCode: 'CAD'})).toBe(
      false,
    );
  });

  it('returns false when compare-at equals price', () => {
    expect(
      hasDiscount(price, {amount: '28.96', currencyCode: 'CAD'}),
    ).toBe(false);
  });
});

describe('discountPercentage', () => {
  it('calculates correct discount', () => {
    const price: Money = {amount: '28.96', currencyCode: 'CAD'};
    const compare: Money = {amount: '45.0', currencyCode: 'CAD'};
    expect(discountPercentage(price, compare)).toBe(36);
  });

  it('returns 0 when compare-at is 0', () => {
    const price: Money = {amount: '10', currencyCode: 'CAD'};
    const compare: Money = {amount: '0', currencyCode: 'CAD'};
    expect(discountPercentage(price, compare)).toBe(0);
  });
});
