type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const stores = new Map<string, Map<string, RateLimitEntry>>();

/**
 * Basic in-memory rate limiter
 * @param storeName Unique name for the store (e.g. 'api-audit')
 * @param key Unique key for the client (e.g. IP or email)
 * @param limit Max number of requests allowed
 * @param windowMs Window size in milliseconds
 * @returns boolean True if allowed, false if limited
 */
export function rateLimit(
  storeName: string,
  key: string,
  limit: number,
  windowMs: number
): { success: boolean; limit: number; remaining: number; reset: number } {
  if (!stores.has(storeName)) {
    stores.set(storeName, new Map());
  }

  const store = stores.get(storeName)!;
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    const newEntry = { count: 1, resetAt: now + windowMs };
    store.set(key, newEntry);
    return { success: true, limit, remaining: limit - 1, reset: newEntry.resetAt };
  }

  if (entry.count >= limit) {
    return { success: false, limit, remaining: 0, reset: entry.resetAt };
  }

  entry.count += 1;
  return { success: true, limit, remaining: limit - entry.count, reset: entry.resetAt };
}
