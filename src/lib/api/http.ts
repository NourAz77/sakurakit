import type { ApiErrorCode } from "./types";

export class ApiError extends Error {
  constructor(
    public code: ApiErrorCode,
    public status: number,
    public detail?: string,
  ) {
    super(code);
    this.name = "ApiError";
  }
}

export const request = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", Accept: "application/json", ...init?.headers },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const code = body?.code ?? body?.error?.code ?? (typeof body?.error === "string" ? body.error : undefined);
    throw new ApiError((code ?? "UNKNOWN") as ApiErrorCode, response.status, body?.error?.message ?? body?.message);
  }

  return response.json() as Promise<T>;
};
