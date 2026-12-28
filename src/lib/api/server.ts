import "server-only";
import { request } from "./http";

const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;
const APP_ORIGIN = process.env.APP_ORIGIN;

export type ClientContext = { sessionId: string; ip?: string };

export const serverApi = <T>(path: string, init?: RequestInit, client?: ClientContext) => {
  if (!API_URL) throw new Error("API_URL is not set (e.g. http://localhost:8000/api/v1 in .env.local)");
  return request<T>(`${API_URL}${path}`, {
    ...init,
    headers: {
      ...(APP_ORIGIN && { Origin: APP_ORIGIN }),
      ...(API_KEY && { "X-Api-Key": API_KEY }),
      ...(client && { "X-Session-Id": client.sessionId }),
      ...(client?.ip && { "X-Client-Ip": client.ip }),
      ...init?.headers,
    },
  });
};
