import {formatBadgeLabel} from '@shared/components/Badge.viewModel';

describe('formatBadgeLabel', () => {
  it('returns count as string for normal values', () => {
    expect(formatBadgeLabel(3)).toBe('3');
    expect(formatBadgeLabel(99)).toBe('99');
  });

  it('caps at 99+', () => {
    expect(formatBadgeLabel(100)).toBe('99+');
    expect(formatBadgeLabel(999)).toBe('99+');
  });
});
