import { z } from "zod";

/**
 * Shared between the client form and the API route so validation rules
 * can never drift apart.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "An email address is required so I can reply.")
    .email("That email address doesn't look right."),
  subject: z
    .string()
    .trim()
    .min(4, "Please add a short subject.")
    .max(140, "Please keep the subject under 140 characters."),
  message: z
    .string()
    .trim()
    .min(20, "A little more detail helps — at least 20 characters.")
    .max(4000, "Please keep the message under 4000 characters."),
  /** Hidden anti-spam field: must stay empty. */
  company: z.string().max(0).optional(),
  /** Honeypot timing — submissions faster than 2s are treated as bots. */
  formOpenedAt: z.number().optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export type ContactField = keyof Pick<
  ContactPayload,
  "name" | "email" | "subject" | "message"
>;

export type ContactResponse = {
  ok: boolean;
  message: string;
  /** Delivery channel used, so the UI can tell the truth about what happened. */
  channel?: "email" | "log" | "none";
  fieldErrors?: Partial<Record<ContactField, string>>;
};
