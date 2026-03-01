type Bucket = { count: number; resetAt: number };
const store: Record<string, Bucket> = {};

function getClientIp(req: Request): string {
  // Works behind proxies if they pass x-forwarded-for
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export function pruneRateLimitStore() {
  const now = Date.now();
  for (const k of Object.keys(store)) {
    if (store[k].resetAt <= now) delete store[k];
  }
}

export function rateLimit(req: Request, key: string, limit: number, windowMs: number) {
  const ip = getClientIp(req);
  const bucketKey = `${key}:${ip}`;
  const now = Date.now();
  const b = store[bucketKey];
  if (!b || b.resetAt <= now) {
    store[bucketKey] = { count: 1, resetAt: now + windowMs };
    return { ok: true, remaining: limit - 1 };
  }
  b.count += 1;
  if (b.count > limit) return { ok: false, remaining: 0 };
  return { ok: true, remaining: Math.max(0, limit - b.count) };
}
