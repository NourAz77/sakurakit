export type ApiErrorCode = "UNKNOWN" | "NOT_FOUND" | "VALIDATION" | "UNAUTHORIZED" | "FORBIDDEN" | "RATE_LIMITED" | (string & {});

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  perPage: number;
};

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
