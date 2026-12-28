import "server-only";
import type { ContactMessage } from "./types";
import { serverApi } from "./server";

export const sendContactMessage = async (message: ContactMessage) => {
  if (!process.env.API_URL) {
    console.info("[contact] API_URL is not set, message not forwarded:", message.subject);
    return { ok: true };
  }
  return serverApi<{ ok: boolean }>("/contact", { method: "POST", body: JSON.stringify(message) });
};
