import { z } from "zod";

export const CONTACT_LIMITS = { name: 80, subject: 120, message: 2000 } as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "tooShort").max(CONTACT_LIMITS.name, "tooLong"),
  email: z.email("email"),
  subject: z.string().trim().min(3, "tooShort").max(CONTACT_LIMITS.subject, "tooLong"),
  message: z.string().trim().min(10, "tooShort").max(CONTACT_LIMITS.message, "tooLong"),
});

export type ContactValues = z.infer<typeof contactSchema>;

export type ContactErrorKey = "required" | "tooShort" | "tooLong" | "email";
