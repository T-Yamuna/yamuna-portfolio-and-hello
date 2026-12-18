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

/** Where a message goes: a Web3Forms access key when there is one, else the inbox address. */
export type ContactDelivery = { web3formsKey: string; email: string };

/**
 * Delivers the message to the owner's inbox. With a Web3Forms access key it
 * goes through Web3Forms; without one it goes through FormSubmit, which needs
 * no key but holds its answer for 30 seconds to 2 minutes. Reports "sent" only
 * when the service confirms it accepted the message; never assumes success.
 */
export async function sendContactMessage(
  values: ContactValues,
  delivery: ContactDelivery,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactResult> {
  const key = delivery.web3formsKey.trim();
  const recipient = delivery.email.trim();
  if (!key && !recipient) return "not_configured";
  const subject = `Portfolio message: ${values.subject}`;
  const request = key
    ? {
        url: "https://api.web3forms.com/submit",
        timeout: 20_000,
        body: { access_key: key, ...values, subject, from_name: values.name },
      }
    : {
        url: `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
        // FormSubmit answers only once it has finished, which can take 2 minutes.
        timeout: 150_000,
        body: { ...values, _subject: subject, _template: "table" },
      };
  try {
    const response = await fetchImpl(request.url, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      signal: AbortSignal.timeout(request.timeout),
      body: JSON.stringify(request.body),
    });
    if (!response.ok) return "failed";
    const answer = (await response.json()) as { success?: unknown };
    return answer.success === true || answer.success === "true" ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
