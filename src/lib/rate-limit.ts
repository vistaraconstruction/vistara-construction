/**
 * Small in-memory guard. It resets on deploy and is per server instance, which
 * is enough for basic spam protection. For heavy traffic, use a shared store.
 */
const hits = new Map<string, number[]>();
const MAX_KEYS = 5000;

export function isRateLimited(key: string, limit = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value!);
  return false;
}

const delivered = new Map<string, number>();

export function wasRecentlyDelivered(key: string, windowMs = 10 * 60_000): boolean {
  const time = delivered.get(key);
  return time !== undefined && Date.now() - time < windowMs;
}

export function markDelivered(key: string) {
  delivered.set(key, Date.now());
  if (delivered.size > MAX_KEYS) delivered.delete(delivered.keys().next().value!);
}
