/**
 * Basic sliding-window in-memory rate limiter for API routes.
 * Note: For multi-instance serverless deployments, replace with Redis/Upstash.
 */

interface Bucket {
  timestamps: number[];
}

const store = new Map<string, Bucket>();

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = store.get(key) ?? { timestamps: [] };
  const recent = existing.timestamps.filter((t) => t > cutoff);

  if (recent.length >= limit) {
    store.set(key, { timestamps: recent });
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });
  return { allowed: true, remaining: limit - recent.length };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return headers.get('x-real-ip') || '127.0.0.1';
}

