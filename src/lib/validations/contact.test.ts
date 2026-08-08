import { describe, expect, it } from "vitest";
import { contactFormSchema } from "./contact";

const validPayload = {
  name: "Priya Sharma",
  businessName: "Sharma Traders",
  phone: "+91 98765 43210",
  email: "priya@example.com",
  businessType: "Retail / Shop",
  message: "Looking for a one-page website for my shop.",
};

describe("contactFormSchema", () => {
  it("accepts a fully valid payload", () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("accepts a valid payload with an empty honeypot field", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, company_website: "" });
    expect(result.success).toBe(true);
  });

  it.each([
    ["name", "P"],
    ["businessName", "S"],
    ["message", "too short"],
  ])("rejects %s that is below the minimum length", (field, value) => {
    const result = contactFormSchema.safeParse({ ...validPayload, [field]: value });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it.each(["12345", "abcdefghij", "+91-98-76-54-32-10-00"])(
    "rejects malformed phone number %s",
    (phone) => {
      const result = contactFormSchema.safeParse({ ...validPayload, phone });
      expect(result.success).toBe(false);
    },
  );

  it("accepts phone numbers with spaces, dashes, and a leading +", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, phone: "+91-98765-43210" });
    expect(result.success).toBe(true);
  });

  it("rejects a businessType outside the fixed list", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, businessType: "Something Else" });
    expect(result.success).toBe(false);
  });

  it("parses successfully even with a filled honeypot field", () => {
    // The schema intentionally does not reject this — the API route decides
    // what to do with a filled honeypot (pretend success), so a bot can't
    // tell its submission was ignored.
    const result = contactFormSchema.safeParse({
      ...validPayload,
      company_website: "https://spam.example.com",
    });
    expect(result.success).toBe(true);
  });

  it("trims whitespace from text fields", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, name: "  Priya Sharma  " });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Priya Sharma");
    }
  });
});
