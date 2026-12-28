import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { SITE_KEY } from "@/lib/site";

export const SESSION_COOKIE = `${SITE_KEY}_sid`;

const MAX_AGE_S = 24 * 60 * 60;
const REFRESH_AFTER_MS = 60 * 60 * 1000;
const DEV_SECRET = "dev-only-session-secret-do-not-use-in-production";

const secret = () => {
  const value = process.env.SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");
  return DEV_SECRET;
};

export const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export const sameSignature = (expected: string, received: string) => {
  const a = Buffer.from(expected);
  const b = Buffer.from(received);
  return a.length === b.length && timingSafeEqual(a, b);
};

const serialize = (id: string, issuedAt = Date.now()) => {
  const payload = `${id}.${issuedAt}`;
  return `${payload}.${sign(payload)}`;
};

type Session = { id: string; issuedAt: number };

export const readSession = (value: string | undefined): Session | null => {
  const [id, issuedAtRaw, signature, ...rest] = value?.split(".") ?? [];
  if (!id || !issuedAtRaw || !signature || rest.length > 0) return null;

  if (!sameSignature(sign(`${id}.${issuedAtRaw}`), signature)) return null;

  const issuedAt = Number(issuedAtRaw);
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > MAX_AGE_S * 1000) return null;

  return { id, issuedAt };
};

export const newSession = () => serialize(randomUUID());

export const refreshSession = (value: string | undefined) => {
  const session = readSession(value);
  if (!session) return newSession();
  if (Date.now() - session.issuedAt > REFRESH_AFTER_MS) return serialize(session.id);
  return null;
};

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" && !["false", "0"].includes(process.env.COOKIE_SECURE ?? ""),
  sameSite: "lax",
  path: "/",
  maxAge: MAX_AGE_S,
} as const;
