import crypto from "crypto";

const COOKIE_NAME = "skalero-admin";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) throw new Error("ADMIN_SECRET not configured");
  return secret;
}

export function signToken(): string {
  const ts = Date.now().toString();
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(ts)
    .digest("hex");
  return `${ts}.${sig}`;
}

export function verifyToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const [ts, sig] = token.split(".");
  if (!ts || !sig) return false;
  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(ts)
    .digest("hex");
  if (sig.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const age = (Date.now() - Number(ts)) / 1000;
  if (Number.isNaN(age) || age < 0 || age > COOKIE_MAX_AGE) return false;
  return true;
}

export function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

export function buildCookie(value: string): string {
  const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
  return [
    `${COOKIE_NAME}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    isProd ? "Secure" : "",
    `Max-Age=${COOKIE_MAX_AGE}`,
  ]
    .filter(Boolean)
    .join("; ");
}

export function clearCookie(): string {
  const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
  return [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    isProd ? "Secure" : "",
    "Max-Age=0",
  ]
    .filter(Boolean)
    .join("; ");
}

export function isAuthed(cookieHeader: string | undefined): boolean {
  const cookies = parseCookies(cookieHeader);
  return verifyToken(cookies[COOKIE_NAME]);
}
