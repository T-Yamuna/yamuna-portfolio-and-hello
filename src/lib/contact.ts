import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  subject: z.string().trim().min(1, "Please enter a subject.").max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactValues;
export type ContactResult = "sent" | "failed" | "not_configured";

/** Returns the first error message per field, or the parsed values. */
export function validateContact(
  input: Record<ContactField, string>,
): { ok: true; values: ContactValues } | { ok: false; errors: Partial<Record<ContactField, string>> } {
  const result = contactSchema.safeParse(input);
  if (result.success) return { ok: true, values: result.data };
  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false, errors };
}

/**
 * Delivers the message to the owner's inbox through FormSubmit, which needs
 * no account or key: the inbox address is the form's address. Reports "sent"
 * only when FormSubmit confirms it accepted the message; never assumes success.
 */
export async function sendContactMessage(
  values: ContactValues,
  recipientEmail: string,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactResult> {
  const recipient = recipientEmail.trim();
  if (!recipient) return "not_configured";
  try {
    const response = await fetchImpl(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      // Give up after a minute rather than leave the visitor on "Sending…" forever.
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        ...values,
        _subject: `Portfolio message: ${values.subject}`,
        _template: "table",
      }),
    });
    if (!response.ok) return "failed";
    const body = (await response.json()) as { success?: unknown };
    return body.success === true || body.success === "true" ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
