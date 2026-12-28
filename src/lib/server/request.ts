import "server-only";
import { cookies, headers } from "next/headers";
import { connection } from "next/server";
import type { ClientContext } from "@/lib/api/server";
import { readSession, SESSION_COOKIE } from "./session";

export const isSameOrigin = (request: Request) => {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite === "same-origin";

  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

export const getSessionId = async () => {
  await connection();
  return readSession((await cookies()).get(SESSION_COOKIE)?.value)?.id ?? null;
};

export const getClientIp = async () => {
  if (process.env.TRUST_PROXY !== "true") return undefined;
  const list = await headers();
  return list.get("cf-connecting-ip") ?? list.get("x-forwarded-for")?.split(",")[0]?.trim() ?? list.get("x-real-ip") ?? undefined;
};

export const getClientContext = async (): Promise<ClientContext | null> => {
  const sessionId = await getSessionId();
  return sessionId ? { sessionId, ip: await getClientIp() } : null;
};
