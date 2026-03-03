import {QueryClient} from '@tanstack/react-query';
import {
  QUERY_STALE_TIME_MS,
  QUERY_CACHE_TIME_MS,
  QUERY_RETRY_COUNT,
  RETRY_DELAY_BASE_MS,
  RETRY_DELAY_MAX_MS,
} from '@shared/constants';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME_MS,
      gcTime: QUERY_CACHE_TIME_MS,
      retry: QUERY_RETRY_COUNT,
      retryDelay: (attemptIndex) =>
        Math.min(RETRY_DELAY_BASE_MS * 2 ** attemptIndex, RETRY_DELAY_MAX_MS),
    },
  },
});
