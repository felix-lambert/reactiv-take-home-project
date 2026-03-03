import {MESSAGES} from '@shared/constants';

export class NetworkError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
  ) {
    super(message);
    this.name = 'NetworkError';
  }
}

export function toNetworkError(error: unknown): NetworkError {
  if (error instanceof NetworkError) {
    return error;
  }
  if (error instanceof Error && error.name === 'AbortError') {
    return new NetworkError(MESSAGES.NETWORK_TIMEOUT);
  }
  return new NetworkError(MESSAGES.NETWORK_OFFLINE);
}

export function httpError(statusCode: number): NetworkError {
  if (statusCode === 404) {
    return new NetworkError(MESSAGES.NOT_FOUND, statusCode);
  }
  if (statusCode >= 500) {
    return new NetworkError(MESSAGES.SERVER_ERROR, statusCode);
  }
  return new NetworkError(MESSAGES.UNKNOWN_ERROR, statusCode);
}
