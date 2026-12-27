/**
 * Backend API settings. The URL comes from EXPO_PUBLIC_API_URL (see .env.example).
 * Expo only replaces the variable when it is written in full, as it is here.
 */
const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

/** Backend address without a trailing slash, or undefined when it is not configured. */
export const API_BASE_URL = configuredUrl ? configuredUrl.replace(/\/+$/, '') : undefined;

export const API_TIMEOUT_MS = 15_000;
