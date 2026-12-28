import { request } from "./http";

export const browserApi = <T>(path: string, init?: RequestInit) => request<T>(`/api${path}`, init);
