import { ApiError } from "@/lib/api/http";
import { sendContactMessage } from "@/lib/api/contact";
import { contactSchema } from "@/lib/forms/contact";
import { createRateLimiter } from "@/lib/server/rateLimit";
import { getClientIp, getSessionId, isSameOrigin } from "@/lib/server/request";

const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const fail = (code: string, status: number, headers?: HeadersInit) => Response.json({ code }, { status, headers });

export const POST = async (request: Request) => {
  if (!isSameOrigin(request)) return fail("FORBIDDEN", 403);

  const key = (await getSessionId()) ?? (await getClientIp()) ?? "anonymous";
  const { allowed, retryAfterS } = limiter.hit(key);
  if (!allowed) return fail("RATE_LIMITED", 429, { "Retry-After": String(retryAfterS) });

  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail("VALIDATION", 400);

  try {
    return Response.json(await sendContactMessage(parsed.data));
  } catch (error) {
    if (error instanceof ApiError) return fail(error.code, error.status >= 500 ? 502 : error.status);
    throw error;
  }
};
