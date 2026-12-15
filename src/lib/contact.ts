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
 * Delivers the message through Formspree. Reports "sent" only when Formspree
 * confirms it accepted the message; never assumes success.
 */
export async function sendContactMessage(
  values: ContactValues,
  formspreeFormId: string,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactResult> {
  const formId = formspreeFormId.trim();
  if (!formId) return "not_configured";
  try {
    const response = await fetchImpl(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
