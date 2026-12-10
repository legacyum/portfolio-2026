import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const ALLOWED_ORIGINS = new Set([
  "https://alessandroaltamirano.dev",
  "https://www.alessandroaltamirano.dev",
  "https://portfolio-alessandro-2026.vercel.app",
]);

const ALLOWED_HOSTNAMES = new Set([
  "alessandroaltamirano.dev",
  "www.alessandroaltamirano.dev",
  "portfolio-alessandro-2026.vercel.app",
]);

const LOCALHOST_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
]);

const LOCALHOST_ORIGIN_RE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_BODY_BYTES = 16_384;

// Bounded per-isolate burst limiter (defense-in-depth on top of Cloudflare Turnstile)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const ipHits = new Map<string, number[]>();

function isLocalhostAllowed(): boolean {
  return Deno.env.get("ALLOW_LOCALHOST_ORIGINS")?.trim() === "true";
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return isLocalhostAllowed() && LOCALHOST_ORIGIN_RE.test(origin);
}

function isAllowedHostname(hostname: string): boolean {
  return ALLOWED_HOSTNAMES.has(hostname) ||
    (isLocalhostAllowed() && LOCALHOST_HOSTNAMES.has(hostname));
}

function corsHeadersFor(origin: string | null): Record<string, string> {
  const allowOrigin = origin && isAllowedOrigin(origin)
    ? origin
    : "https://alessandroaltamirano.dev";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, x-client-info",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeadersFor(origin),
  });
}

function getClientIp(req: Request): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return "";
}

function isRateLimited(ip: string): boolean {
  if (!ip) return false;
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      if (!timestamps.some((ts) => ts > cutoff)) ipHits.delete(key);
    }
  }
  return false;
}

function getAdminHeaders(): Record<string, string> | null {
  const secretJson = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (secretJson) {
    try {
      const parsed = JSON.parse(secretJson) as Record<string, string>;
      if (parsed?.default) {
        return {
          "Content-Type": "application/json",
          apikey: parsed.default,
          Prefer: "return=minimal",
        };
      }
    } catch {
      // Fallback to legacy SUPABASE_SERVICE_ROLE_KEY below
    }
  }
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (serviceRole) {
    return {
      "Content-Type": "application/json",
      apikey: serviceRole,
      Authorization: `Bearer ${serviceRole}`,
      Prefer: "return=minimal",
    };
  }
  return null;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");

  if (req.method === "OPTIONS") {
    if (!isAllowedOrigin(origin)) {
      return jsonResponse({ ok: false, error: "origin_not_allowed" }, 403, origin);
    }
    return new Response(null, { status: 204, headers: corsHeadersFor(origin) });
  }

  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, origin);
  }

  if (!isAllowedOrigin(origin)) {
    return jsonResponse({ ok: false, error: "origin_not_allowed" }, 403, origin);
  }

  let rawBody = "";
  try {
    rawBody = await req.text();
  } catch {
    return jsonResponse({ ok: false, error: "invalid_body" }, 400, origin);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "payload_too_large" }, 413, origin);
  }

  let data: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
  }

  // Honeypot: drop naive bots silently without hitting Turnstile or the database.
  if (typeof data.company_website === "string" && data.company_website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200, origin);
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const locale = data.locale === "en" ? "en" : "es";
  const rawPageUrl = typeof data.page_url === "string" ? data.page_url.trim() : "";
  const page_url = /^https?:\/\//i.test(rawPageUrl) ? rawPageUrl.slice(0, 300) : null;
  const headerUa = req.headers.get("user-agent")?.trim() ?? "";
  const bodyUa = typeof data.user_agent === "string" ? data.user_agent.trim() : "";
  const user_agent = (headerUa || bodyUa).slice(0, 400) || null;
  const turnstileToken = typeof data.turnstileToken === "string" ? data.turnstileToken.trim() : "";

  if (
    name.length < 2 || name.length > 120 ||
    email.length < 5 || email.length > 200 || !EMAIL_RE.test(email) ||
    message.length < 10 || message.length > 4000
  ) {
    return jsonResponse({ ok: false, error: "invalid_fields" }, 400, origin);
  }

  if (turnstileToken.length < 10 || turnstileToken.length > 2048) {
    return jsonResponse({ ok: false, error: "turnstile_required" }, 400, origin);
  }

  const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY")?.trim();
  if (!turnstileSecret) {
    console.error("submit-contact: TURNSTILE_SECRET_KEY is not configured");
    return jsonResponse({ ok: false, error: "service_unavailable" }, 503, origin);
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return jsonResponse({ ok: false, error: "rate_limited" }, 429, origin);
  }

  // Server-side Cloudflare Turnstile verification
  const verifyParams = new URLSearchParams();
  verifyParams.set("secret", turnstileSecret);
  verifyParams.set("response", turnstileToken);
  verifyParams.set("idempotency_key", crypto.randomUUID());
  if (clientIp) verifyParams.set("remoteip", clientIp);

  let verifyOutcome: { success?: boolean; hostname?: string; "error-codes"?: string[] };
  try {
    const verifyRes = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: verifyParams.toString(),
    });
    if (!verifyRes.ok) {
      console.error("submit-contact: Turnstile siteverify HTTP error", verifyRes.status);
      return jsonResponse({ ok: false, error: "turnstile_unreachable" }, 502, origin);
    }
    verifyOutcome = await verifyRes.json();
  } catch (err) {
    console.error("submit-contact: Turnstile siteverify network error", err);
    return jsonResponse({ ok: false, error: "turnstile_unreachable" }, 502, origin);
  }

  const verifiedHost = typeof verifyOutcome.hostname === "string"
    ? verifyOutcome.hostname.toLowerCase()
    : "";
  if (!verifyOutcome.success || !isAllowedHostname(verifiedHost)) {
    console.warn("submit-contact: Turnstile rejected", {
      success: verifyOutcome.success,
      hostname: verifiedHost,
      codes: verifyOutcome["error-codes"],
    });
    return jsonResponse({ ok: false, error: "turnstile_failed" }, 403, origin);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")?.trim();
  const adminHeaders = getAdminHeaders();
  if (!supabaseUrl || !adminHeaders) {
    console.error("submit-contact: Supabase admin environment not configured");
    return jsonResponse({ ok: false, error: "service_unavailable" }, 503, origin);
  }

  try {
    const dbRes = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
      method: "POST",
      headers: adminHeaders,
      body: JSON.stringify({
        name,
        email,
        message,
        locale,
        page_url,
        user_agent,
      }),
    });

    if (!dbRes.ok) {
      const errText = await dbRes.text().catch(() => "");
      console.error("submit-contact: database insert failed", dbRes.status, errText);
      return jsonResponse({ ok: false, error: "storage_failed" }, 500, origin);
    }
  } catch (err) {
    console.error("submit-contact: database insert exception", err);
    return jsonResponse({ ok: false, error: "storage_failed" }, 500, origin);
  }

  return jsonResponse({ ok: true }, 201, origin);
});
