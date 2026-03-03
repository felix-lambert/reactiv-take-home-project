// ── API ─────────────────────────────────────────────────────────

export const PRODUCTS_URL =
  'https://gist.githubusercontent.com/agorovyi/40dcd166a38b4d1e9156ad66c87111b7/raw/36f1c815dd83ed8189e55e6e6619b5d7c7c4e7d6/testProducts.json';

export const REQUEST_TIMEOUT_MS = 10_000;

// ── Query / Cache ───────────────────────────────────────────────

export const QUERY_STALE_TIME_MS = 5 * 60 * 1000; // 5 minutes
export const QUERY_CACHE_TIME_MS = 24 * 60 * 60 * 1000; // 24 hours
export const QUERY_RETRY_COUNT = 2;
export const RETRY_DELAY_BASE_MS = 1000;
export const RETRY_DELAY_MAX_MS = 10_000;

// ── Storage Keys ────────────────────────────────────────────────

export const PRODUCTS_CACHE_KEY = '@reactiv_products_cache';
export const PRODUCTS_CACHE_TIMESTAMP_KEY = '@reactiv_products_cache_ts';
export const CART_STORAGE_KEY = '@reactiv_cart';

// ── UI Behaviour ────────────────────────────────────────────────

export const FEEDBACK_DURATION_MS = 1600;
export const BADGE_COUNT_MAX = 99;

// ── Animation ───────────────────────────────────────────────────

export const SKELETON_PULSE_DURATION_MS = 800;
export const SKELETON_OPACITY_MIN = 0.3;
export const PRESS_SPRING_SPEED_IN = 50;
export const PRESS_SPRING_SPEED_OUT = 20;
export const PRESS_SPRING_BOUNCINESS = 4;
export const DEFAULT_CURRENCY_CODE = 'CAD';
