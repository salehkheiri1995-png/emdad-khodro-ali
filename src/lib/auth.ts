import { createHmac, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "emdad_admin";
const HOST_COOKIE_NAME = "__Host-emdad_admin";
const MAX_AGE = 60 * 60 * 24 * 7;
const DEV_SECRET = "emdad-local-development-secret";
const DEV_PASSWORD = "admin123";

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

function getSecret(): string {
  const secret = process.env.AUTH_SECRET?.trim();
  if (secret && secret.length >= 32) return secret;
  if (isProduction()) {
    throw new Error(
      "AUTH_SECRET is missing or too short. Set a random value of at least 32 characters before running in production.",
    );
  }
  return DEV_SECRET;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export function createToken(): string {
  const now = Date.now();
  const payload = Buffer.from(
    JSON.stringify({
      exp: now + MAX_AGE * 1000,
      iat: now,
      role: "admin",
      jti: randomUUID(),
    }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token?: string): boolean {
  if (!token || !token.includes(".")) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      role?: string;
      exp?: number;
      iat?: number;
    };
    return (
      parsed.role === "admin" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now() &&
      (parsed.iat === undefined || parsed.iat <= Date.now())
    );
  } catch {
    return false;
  }
}

function verifyScrypt(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const salt = Buffer.from(parts[1], "hex");
  const expected = Buffer.from(parts[2], "hex");
  if (salt.length === 0 || expected.length === 0) return false;
  const derived = scryptSync(password, salt, expected.length);
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

export function hashPassword(password: string): string {
  const salt = Buffer.from(randomUUID().replace(/-/g, ""), "hex");
  const derived = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${derived.toString("hex")}`;
}

export function isAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_PASSWORD_HASH?.trim() ||
      process.env.ADMIN_PASSWORD?.trim() ||
      (!isProduction() && DEV_PASSWORD),
  );
}

export function checkPassword(password: string): boolean {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (hash) return verifyScrypt(password, hash);

  const expected = process.env.ADMIN_PASSWORD?.trim() || (isProduction() ? "" : DEV_PASSWORD);
  if (!expected) return false;

  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function activeCookieName(): string {
  return isProduction() ? HOST_COOKIE_NAME : COOKIE_NAME;
}

export async function setSession(): Promise<void> {
  const store = await cookies();
  store.set(activeCookieName(), createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction(),
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(activeCookieName());
  store.delete(COOKIE_NAME);
  store.delete(HOST_COOKIE_NAME);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return (
    verifyToken(store.get(activeCookieName())?.value) ||
    verifyToken(store.get(COOKIE_NAME)?.value) ||
    verifyToken(store.get(HOST_COOKIE_NAME)?.value)
  );
}

export { COOKIE_NAME, HOST_COOKIE_NAME, MAX_AGE };
