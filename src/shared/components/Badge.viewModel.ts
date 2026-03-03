import {BADGE_COUNT_MAX} from '@shared/constants';

export function formatBadgeLabel(count: number): string {
  if (count > BADGE_COUNT_MAX) {
    return `${BADGE_COUNT_MAX}+`;
  }
  return count.toString();
}
