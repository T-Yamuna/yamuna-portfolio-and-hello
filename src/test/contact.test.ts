import { describe, expect, it, vi } from "vitest";
import { sendContactMessage, validateContact } from "@/lib/contact";

const valid = { name: "Asha", email: "asha@example.com", subject: "Hello", message: "Hi Yamuna" };

describe("contact form validation", () => {
  it("requires name, email, subject and message", () => {
    const result = validateContact({ name: " ", email: "", subject: "", message: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name", "subject"]);
  });

  it("rejects an invalid email address", () => {
    const result = validateContact({ ...valid, email: "not-an-email" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.email).toBe("Please enter a valid email address.");
  });

  it("accepts a complete message", () => {
    expect(validateContact(valid).ok).toBe(true);
  });
});

const viaEmail = { web3formsKey: "", email: "owner@example.com" };
const viaKey = { web3formsKey: "key-123", email: "owner@example.com" };
const sentBody = (mock: ReturnType<typeof vi.fn>) =>
  JSON.parse(mock.mock.calls[0]?.[1]?.body as string) as Record<string, string>;

describe("contact form delivery", () => {
  it("never reports success when no delivery service is configured", async () => {
    const fetchImpl = vi.fn();
    expect(await sendContactMessage(valid, { web3formsKey: "", email: "" }, fetchImpl)).toBe("not_configured");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports sent only when the service confirms delivery", async () => {
    const ok = vi.fn().mockResolvedValue(new Response('{"success":"true"}', { status: 200 }));
    expect(await sendContactMessage(valid, viaEmail, ok)).toBe("sent");
    expect(ok).toHaveBeenCalledWith(
      "https://formsubmit.co/ajax/owner%40example.com",
      expect.objectContaining({ method: "POST" }),
    );
    expect(sentBody(ok)).toMatchObject(valid);
  });

  it("uses the faster key-based service when an access key is set", async () => {
    const ok = vi.fn().mockResolvedValue(new Response('{"success":true}', { status: 200 }));
    expect(await sendContactMessage(valid, viaKey, ok)).toBe("sent");
    expect(ok).toHaveBeenCalledWith("https://api.web3forms.com/submit", expect.objectContaining({ method: "POST" }));
    expect(sentBody(ok)).toMatchObject({
      access_key: "key-123",
      name: valid.name,
      email: valid.email,
      message: valid.message,
    });
  });

  it("reports failure when the service answers without confirming delivery", async () => {
    for (const delivery of [viaEmail, viaKey]) {
      const unconfirmed = vi.fn().mockResolvedValue(
        new Response('{"success":"false","message":"This form needs Activation."}', { status: 200 }),
      );
      expect(await sendContactMessage(valid, delivery, unconfirmed)).toBe("failed");
    }
  });

  it("reports failure when the service rejects or is unreachable", async () => {
    const rejected = vi.fn().mockResolvedValue(new Response("{}", { status: 422 }));
    expect(await sendContactMessage(valid, viaEmail, rejected)).toBe("failed");
    const offline = vi.fn().mockRejectedValue(new Error("network"));
    expect(await sendContactMessage(valid, viaKey, offline)).toBe("failed");
  });
});
