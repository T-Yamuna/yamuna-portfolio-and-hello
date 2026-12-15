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

describe("contact form delivery", () => {
  it("never reports success when no delivery service is configured", async () => {
    const fetchImpl = vi.fn();
    expect(await sendContactMessage(valid, "", fetchImpl)).toBe("not_configured");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports sent only when the service confirms delivery", async () => {
    const ok = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    expect(await sendContactMessage(valid, "abc123", ok)).toBe("sent");
    expect(ok).toHaveBeenCalledWith("https://formspree.io/f/abc123", expect.objectContaining({ method: "POST" }));
  });

  it("reports failure when the service rejects or is unreachable", async () => {
    const rejected = vi.fn().mockResolvedValue(new Response("{}", { status: 422 }));
    expect(await sendContactMessage(valid, "abc123", rejected)).toBe("failed");
    const offline = vi.fn().mockRejectedValue(new Error("network"));
    expect(await sendContactMessage(valid, "abc123", offline)).toBe("failed");
  });
});
