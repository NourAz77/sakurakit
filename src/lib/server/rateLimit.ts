import "server-only";

type Bucket = { count: number; resetAt: number };

export const createRateLimiter = ({ limit, windowMs }: { limit: number; windowMs: number }) => {
  const buckets = new Map<string, Bucket>();

  const sweep = (now: number) => {
    if (buckets.size < 10_000) return;
    for (const [key, bucket] of buckets) if (bucket.resetAt <= now) buckets.delete(key);
  };

  return {
    hit: (key: string) => {
      const now = Date.now();
      sweep(now);
      const bucket = buckets.get(key);
      if (!bucket || bucket.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, retryAfterS: 0 };
      }
      bucket.count += 1;
      return { allowed: bucket.count <= limit, retryAfterS: Math.ceil((bucket.resetAt - now) / 1000) };
    },
    reset: (key: string) => buckets.delete(key),
  };
};
