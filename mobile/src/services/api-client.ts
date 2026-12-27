import { API_BASE_URL, API_TIMEOUT_MS } from '@/constants/api';

/**
 * - config: EXPO_PUBLIC_API_URL is missing or invalid
 * - network: the backend could not be reached (offline, wrong address, server stopped)
 * - timeout: the backend took too long to answer
 * - cancelled: the caller aborted the request
 * - http: the backend answered with an error status
 * - parse: the backend answered with something other than JSON
 */
export type ApiErrorKind = 'config' | 'network' | 'timeout' | 'cancelled' | 'http' | 'parse';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  /** HTTP status code, when the backend answered. */
  readonly status?: number;
  /** Error body sent by the backend, when there is one. */
  readonly details?: unknown;

  constructor(kind: ApiErrorKind, message: string, status?: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
    this.details = details;
  }
}

export type ApiRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  /** Sent as JSON. */
  body?: unknown;
  headers?: Record<string, string>;
  timeoutMs?: number;
  /** Lets the caller cancel the request, for example when a screen closes. */
  signal?: AbortSignal;
};

/**
 * Sends a JSON request to the backend and returns the JSON response.
 * Every failure is thrown as an ApiError. An empty response returns undefined.
 *
 * T describes the expected response. It is not checked at runtime.
 */
export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers, timeoutMs = API_TIMEOUT_MS, signal } = options;

  if (!API_BASE_URL || !/^https?:\/\//i.test(API_BASE_URL)) {
    throw new ApiError(
      'config',
      'EXPO_PUBLIC_API_URL must be set to an http:// or https:// address. See mobile/.env.example.'
    );
  }

  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  const cancel = () => controller.abort();
  if (signal?.aborted) cancel();
  signal?.addEventListener('abort', cancel);

  let response: Response;
  let text: string;
  try {
    response = await fetch(`${API_BASE_URL}/${path.replace(/^\/+/, '')}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    // Read the body here so that the timeout covers it too.
    text = await response.text();
  } catch {
    if (timedOut) throw new ApiError('timeout', 'The server took too long to respond.');
    if (signal?.aborted) throw new ApiError('cancelled', 'The request was cancelled.');
    throw new ApiError('network', 'Could not reach the server.');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }

  let data: unknown;
  let isJson = true;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      isJson = false;
    }
  }

  if (!response.ok) {
    throw new ApiError(
      'http',
      `The server returned an error (${response.status}).`,
      response.status,
      data
    );
  }
  if (!isJson) {
    throw new ApiError('parse', 'The server returned an unexpected response.', response.status);
  }
  return data as T;
}
