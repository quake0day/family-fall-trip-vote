// Shared helpers for /functions/api/*. Files prefixed with `_` aren't routed.

export function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extra,
    },
  });
}

export function now() {
  return Math.floor(Date.now() / 1000);
}

const enc = new TextEncoder();
const dec = new TextDecoder();

function b64urlFromBytes(bytes) {
  const b = btoa(String.fromCharCode(...new Uint8Array(bytes)));
  return b.replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function b64urlToBytes(str) {
  let s = str.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

async function hmacKey(env) {
  const secret = env.ADMIN_PASSWORD || "";
  if (!secret) throw new Error("ADMIN_PASSWORD secret not configured");
  return crypto.subtle.importKey(
    "raw", enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false, ["sign", "verify"],
  );
}

export async function makeAdminToken(env, ttlSeconds = 24 * 3600) {
  const payload = JSON.stringify({ exp: now() + ttlSeconds, role: "admin" });
  const payloadB64 = b64urlFromBytes(enc.encode(payload));
  const key = await hmacKey(env);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  return payloadB64 + "." + b64urlFromBytes(sig);
}

export async function verifyAdminToken(env, token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  let expected, got;
  try {
    const key = await hmacKey(env);
    expected = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64)));
    got = b64urlToBytes(sigB64);
  } catch (_) { return false; }
  if (expected.length !== got.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected[i] ^ got[i];
  if (diff !== 0) return false;
  try {
    const payload = JSON.parse(dec.decode(b64urlToBytes(payloadB64)));
    if (payload.role !== "admin") return false;
    if (typeof payload.exp !== "number" || payload.exp < now()) return false;
    return true;
  } catch (_) {
    return false;
  }
}

export async function requireAdmin(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  return verifyAdminToken(env, token);
}

// Voter auth — Bearer = "<code>:<password>".
// Both must match a row in `voters`. Constant-time-ish password compare.
export async function getVoter(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const tok = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  return resolveVoter(env, tok);
}

export async function resolveVoter(env, tok) {
  if (!tok) return null;
  const sep = tok.indexOf(":");
  if (sep < 1) return null;
  const code = tok.slice(0, sep).trim();
  const pw   = tok.slice(sep + 1);
  if (!code || !pw) return null;
  const row = await env.DB.prepare(
    "SELECT code, family_label, voter_label, password FROM voters WHERE code = ?"
  ).bind(code).first();
  if (!row) return null;
  if (!constantTimeEq(row.password, pw)) return null;
  return {
    code:         row.code,
    family_label: row.family_label,
    voter_label:  row.voter_label,
  };
}

function constantTimeEq(a, b) {
  a = String(a ?? ""); b = String(b ?? "");
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function getSetting(env, key) {
  const row = await env.DB.prepare("SELECT value FROM settings WHERE key = ?")
    .bind(key).first();
  return row?.value;
}

export function genCode(prefix = "FAM") {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rnd = new Uint8Array(4);
  crypto.getRandomValues(rnd);
  let out = "";
  for (let i = 0; i < 4; i++) out += alphabet[rnd[i] % alphabet.length];
  return `${prefix}-${out}-2026`;
}

export async function ipHash(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "";
  if (!ip) return null;
  const buf = await crypto.subtle.digest("SHA-256", enc.encode(ip + ":fft-salt"));
  return b64urlFromBytes(buf).slice(0, 16);
}

export const VALID_DESTINATIONS = new Set([
  "vegas-grandcanyon",
  "arizona-scottsdale-saguaro",
  "shenandoah",
  "dc",
  "cruise",
  "clearwater",
]);
