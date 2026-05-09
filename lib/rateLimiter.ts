/**
 * Simple in-memory rate limiter for API endpoints.
 * For production use with multiple instances, consider using Redis.
 */

interface RateLimitEntry {
  count: number;
  firstRequestTime: number;
}

// Store rate limit entries in memory (keyed by IP address)
const rateLimitStore = new Map<string, RateLimitEntry>();

export interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  max: number; // Maximum number of requests allowed in the window
}

// Default configuration: 5 requests per 15 minutes
export const DEFAULT_RATE_LIMIT_CONFIG: RateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
};

// Strict configuration for contact form: 3 requests per hour
export const CONTACT_RATE_LIMIT_CONFIG: RateLimitConfig = {
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // 3 submissions per hour
};

/**
 * Get the client IP address from the request.
 * Handles various proxy scenarios.
 */
export function getClientIP(request: Request): string {
  // Check for forwarded headers (when behind a proxy like Vercel)
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    // x-forwarded-for can contain multiple IPs, take the first one
    return forwarded.split(',')[0].trim();
  }

  // Check for CF-Connecting-IP (Cloudflare)
  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  if (cfConnectingIP) {
    return cfConnectingIP;
  }

  // Check for X-Real-IP
  const realIP = request.headers.get('x-real-ip');
  if (realIP) {
    return realIP;
  }

  // Fallback to a default if no IP can be determined
  return 'unknown';
}

/**
 * Check if a request should be rate limited.
 * Returns an object with whether the request is allowed and any relevant headers.
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = DEFAULT_RATE_LIMIT_CONFIG
): {
  allowed: boolean;
  remaining: number;
  reset: number;
  retryAfter?: number;
} {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry) {
    // First request from this identifier
    rateLimitStore.set(identifier, {
      count: 1,
      firstRequestTime: now,
    });

    return {
      allowed: true,
      remaining: config.max - 1,
      reset: now + config.windowMs,
    };
  }

  // Check if the window has expired
  const windowExpired = now - entry.firstRequestTime >= config.windowMs;

  if (windowExpired) {
    // Reset the window
    rateLimitStore.set(identifier, {
      count: 1,
      firstRequestTime: now,
    });

    return {
      allowed: true,
      remaining: config.max - 1,
      reset: now + config.windowMs,
    };
  }

  // Window is still active
  if (entry.count >= config.max) {
    // Rate limit exceeded
    const retryAfter = Math.ceil(
      (entry.firstRequestTime + config.windowMs - now) / 1000
    );

    return {
      allowed: false,
      remaining: 0,
      reset: entry.firstRequestTime + config.windowMs,
      retryAfter,
    };
  }

  // Increment the count
  entry.count += 1;
  rateLimitStore.set(identifier, entry);

  return {
    allowed: true,
    remaining: config.max - entry.count,
    reset: entry.firstRequestTime + config.windowMs,
  };
}

/**
 * Clean up expired entries from the rate limit store.
 * This should be called periodically to prevent memory leaks.
 */
export function cleanupExpiredEntries(config: RateLimitConfig = DEFAULT_RATE_LIMIT_CONFIG): void {
  const now = Date.now();

  for (const [identifier, entry] of rateLimitStore.entries()) {
    if (now - entry.firstRequestTime >= config.windowMs) {
      rateLimitStore.delete(identifier);
    }
  }
}

// Clean up expired entries every 5 minutes
setInterval(() => {
  cleanupExpiredEntries();
}, 5 * 60 * 1000);
