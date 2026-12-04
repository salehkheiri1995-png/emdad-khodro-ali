import { getSqlite } from "./db";

type Bucket = { count: number; reset: number };

/**
 * Persistent, SQLite-backed rate limiter.
 * Works across process restarts and multiple Next.js workers on the same host.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: boolean; retryAfter: number } {
  const db = getSqlite();
  const now = Date.now();

  const result = db.transaction(() => {
    const bucket = db
      .prepare("SELECT count, reset_at FROM rate_limits WHERE key = ?")
      .get(key) as { count: number; reset_at: number } | undefined;

    if (!bucket || bucket.reset_at <= now) {
      db.prepare(
        `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, 1, ?)
         ON CONFLICT(key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`,
      ).run(key, now + windowMs);
      return { ok: true, retryAfter: 0 };
    }

    if (bucket.count >= limit) {
      return {
        ok: false,
        retryAfter: Math.max(1, Math.ceil((bucket.reset_at - now) / 1000)),
      };
    }

    db.prepare("UPDATE rate_limits SET count = count + 1 WHERE key = ?").run(key);
    return { ok: true, retryAfter: 0 };
  })();

  // Opportunistic cleanup; keeps the table small without a cron job.
  if (Math.random() < 0.01) {
    db.prepare("DELETE FROM rate_limits WHERE reset_at < ?").run(now - 24 * 60 * 60 * 1000);
  }

  return result;
}

export function clientKey(request: Request, scope: string): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "local";
  return `${scope}:${ip}`;
}

export type { Bucket };
