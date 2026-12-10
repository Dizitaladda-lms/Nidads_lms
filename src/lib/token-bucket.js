/**
 * In-memory Token Bucket rate limiter per IP.
 *
 * Defaults:
 * - capacity: 100 tokens
 * - windowMs: 15 minutes (900,000 ms)
 * - refillRate: 100 tokens / 15 min = 1 token every 9 seconds
 *
 * Once all 100 tokens are consumed, tokens refill continuously one-by-one
 * up to the maximum capacity of 100.
 */

const DEFAULT_CAPACITY = 100;
const DEFAULT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_BUCKETS = 5000;

const globalStore = globalThis;
if (!globalStore.__nidadsTokenBuckets) {
  globalStore.__nidadsTokenBuckets = new Map();
}

/** @type {Map<string, { tokens: number, lastRefill: number }>} */
const buckets = globalStore.__nidadsTokenBuckets;

function pruneStaleBuckets(now, windowMs) {
  if (buckets.size <= MAX_BUCKETS) return;
  for (const [key, bucket] of buckets.entries()) {
    if (now - bucket.lastRefill > windowMs) {
      buckets.delete(key);
    }
  }
}

/**
 * Consume 1 token from the IP's token bucket.
 *
 * @param {string} ip
 * @param {object} [options]
 * @param {string} [options.type="default"]
 * @param {number} [options.capacity=100]
 * @param {number} [options.windowMs=900000]
 */
export function consumeTokenBucket(
  ip,
  {
    type = "default",
    capacity = DEFAULT_CAPACITY,
    windowMs = DEFAULT_WINDOW_MS,
  } = {}
) {
  const safeIp = ip && typeof ip === "string" ? ip.trim() : "unknown";
  const key = `${type}:${safeIp}`;
  const now = Date.now();
  const refillRatePerMs = capacity / windowMs;

  pruneStaleBuckets(now, windowMs);

  const existing = buckets.get(key);
  let tokens = capacity;

  if (existing) {
    const elapsed = Math.max(0, now - existing.lastRefill);
    tokens = Math.min(capacity, existing.tokens + elapsed * refillRatePerMs);
  }

  if (tokens >= 1) {
    const remainingTokens = tokens - 1;
    buckets.set(key, {
      tokens: remainingTokens,
      lastRefill: now,
    });

    return {
      allowed: true,
      limit: capacity,
      remaining: Math.floor(remainingTokens),
      retryAfter: 0,
      error: null,
    };
  }

  // Not enough tokens yet — persist refilled fractional progress without consuming
  buckets.set(key, {
    tokens,
    lastRefill: now,
  });

  const msUntilNextToken = Math.ceil((1 - tokens) / refillRatePerMs);
  const retryAfter = Math.max(1, Math.ceil(msUntilNextToken / 1000));

  return {
    allowed: false,
    limit: capacity,
    remaining: 0,
    retryAfter,
    error: `Too many requests from your IP (${safeIp}). Please wait ${retryAfter}s for the next token to refill.`,
  };
}
