import { createHash, createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();

function getTokenSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be at least 32 characters in production.");
  }
  return "srishindhuja-local-dev-secret-change-in-production-2026";
}

export function getClientIp(req: Request): string {
  // Prioritize Netlify's trusted peer connection IP header (cannot be spoofed by visitors)
  const netlifyIp = req.headers.get("x-nf-client-connection-ip")?.trim();
  if (netlifyIp) {
    return netlifyIp;
  }
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export interface RateLimitOptions {
  failClosed?: boolean;
}

export async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  options?: RateLimitOptions
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const failClosed = options?.failClosed ?? false;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (redisUrl && redisToken) {
    try {
      const redisKey = `rl:${key}`;
      const pipeRes = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", redisKey],
          ["PTTL", redisKey],
        ]),
        cache: "no-store",
      });

      if (!pipeRes.ok) {
        throw new Error(`Upstash HTTP ${pipeRes.status}`);
      }

      const results = (await pipeRes.json()) as Array<{
        result?: number;
        error?: string;
      }>;
      const count = Number(results?.[0]?.result ?? 0);
      let pttl = Number(results?.[1]?.result ?? -1);

      if (count === 1 || pttl < 0) {
        await fetch(
          `${redisUrl}/pexpire/${encodeURIComponent(redisKey)}/${windowMs}`,
          {
            method: "POST",
            headers: { Authorization: `Bearer ${redisToken}` },
            cache: "no-store",
          }
        );
        pttl = windowMs;
      }

      if (count > limit) {
        const retryAfterSec = Math.max(1, Math.ceil(pttl / 1000));
        return { allowed: false, retryAfterSec };
      }

      return { allowed: true, retryAfterSec: 0 };
    } catch (err) {
      console.error("[rate-limit] Upstash Redis unreachable:", err);
      if (failClosed) {
        return { allowed: false, retryAfterSec: 60 };
      }
    }
  } else if (process.env.NODE_ENV === "production" && failClosed) {
    console.error(
      "[rate-limit] Upstash Redis credentials missing in production; blocking auth/OTP request."
    );
    return { allowed: false, retryAfterSec: 60 };
  }

  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= limit) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function rateLimitResponse(retryAfterSec: number) {
  return NextResponse.json(
    { error: "Too many requests. Please try again shortly." },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfterSec) },
    }
  );
}

export function verifySameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("host");
  if (!host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export function hashResetToken(token: string): string {
  return createHash("sha256").update(token.trim().toUpperCase()).digest("hex");
}

export function getSupabaseStorageHost(): string | null {
  const raw =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    process.env.SUPABASE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    return parsed.hostname;
  } catch {
    return null;
  }
}

export function isSafeImageUrl(url: string): boolean {
  if (url.startsWith("/images/")) return true;
  const allowedHost = getSupabaseStorageHost();
  if (!allowedHost) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname === allowedHost &&
      parsed.pathname.startsWith("/storage/v1/object/public/")
    );
  } catch {
    return false;
  }
}

export function signOrderAccessToken(orderId: string): string {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60; // 1 hour
  const payload = `${orderId}.${exp}`;
  const sig = createHmac("sha256", getTokenSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyOrderAccessToken(
  token: string,
  expectedOrderId: string
): boolean {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [orderId, expStr, sig] = parts;
  if (orderId !== expectedOrderId) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSig = createHmac("sha256", getTokenSecret())
    .update(`${orderId}.${expStr}`)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  return timingSafeEqual(sigBuf, expBuf);
}
