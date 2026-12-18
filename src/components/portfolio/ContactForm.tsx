import { useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, Loader2, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import {
  sendContactMessage,
  validateContact,
  type ContactField,
  type ContactResult,
} from "@/lib/contact";
import { cn } from "@/lib/utils";
import { buttonClasses } from "./LinkButton";

const empty: Record<ContactField, string> = { name: "", email: "", subject: "", message: "" };

const fields: { name: ContactField; label: string; type: string; autoComplete?: string; max: number }[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", max: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", max: 255 },
  { name: "subject", label: "Subject", type: "text", max: 150 },
];

const inputClasses =
  "w-full rounded-xl border bg-background px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | ContactResult>("idle");
  const connected = profile.email.trim() !== "";

  const update = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors(({ [field]: _removed, ...rest }) => rest);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const checked = validateContact(values);
    if (!checked.ok) {
      setErrors(checked.errors);
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("sending");
    const result = await sendContactMessage(checked.values, {
      web3formsKey: profile.web3formsAccessKey,
      email: profile.email,
    });
    setStatus(result);
    if (result === "sent") setValues(empty);
  };

  const fieldClasses = (field: ContactField) =>
    cn(inputClasses, errors[field] ? "border-destructive" : "border-input");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
      {!connected ? (
        <p className="rounded-xl border border-dashed border-input bg-muted px-4 py-3 text-sm text-muted-foreground">
          This form is not connected to an inbox yet, so messages can't be delivered from here.
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.name === "subject" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`contact-${field.name}`} className="mb-2 block text-sm font-semibold text-foreground">
              {field.label}
            </label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete ?? "off"}
              maxLength={field.max}
              value={values[field.name]}
              onChange={(event) => update(field.name, event.target.value)}
              aria-invalid={errors[field.name] ? true : undefined}
              aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
              className={fieldClasses(field.name)}
            />
            {errors[field.name] ? (
              <p id={`contact-${field.name}-error`} className="mt-1.5 text-sm font-medium text-destructive">
                {errors[field.name]}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(fieldClasses("message"), "resize-y")}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-sm font-medium text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(buttonClasses("primary", "md"), "w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
      >
        {status === "sending" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>

      <div role="status" aria-live="polite">
        {status === "sent" ? (
          <p className="flex items-start gap-2 rounded-xl border border-success bg-card px-4 py-3 text-sm font-medium text-success">
            <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Thank you! Your message has been sent.
          </p>
        ) : null}
        {status === "failed" ? (
          <p className="flex items-start gap-2 rounded-xl border border-destructive bg-card px-4 py-3 text-sm font-medium text-destructive">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Your message could not be sent. Please try again in a moment.
          </p>
        ) : null}
        {status === "not_configured" ? (
          <p className="flex items-start gap-2 rounded-xl border border-destructive bg-card px-4 py-3 text-sm font-medium text-destructive">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Your message was not sent, because this form is not connected to an inbox yet.
          </p>
        ) : null}
      </div>
    </form>
  );
}
