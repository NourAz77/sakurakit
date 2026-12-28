import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { CONSENT_COOKIE, LOCALE_COOKIE } from "./lib/consent";
import { refreshSession, SESSION_COOKIE, sessionCookieOptions } from "./lib/server/session";

const intl = createMiddleware(routing);

const proxy = (request: NextRequest) => {
  const response = intl(request);
  const session = refreshSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (session) response.cookies.set(SESSION_COOKIE, session, sessionCookieOptions);
  const preferences = request.cookies.get(CONSENT_COOKIE)?.value === "all";
  if (!preferences && (response.cookies.has(LOCALE_COOKIE) || request.cookies.has(LOCALE_COOKIE))) {
    response.cookies.delete(LOCALE_COOKIE);
  }
  return response;
};

export default proxy;

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
