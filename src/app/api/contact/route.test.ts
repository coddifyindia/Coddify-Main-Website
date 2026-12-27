import { describe, expect, it, vi, beforeEach } from "vitest";

const insertLead = vi.fn();
const markLeadNotified = vi.fn();
const sendLeadNotificationEmail = vi.fn();
const sendLeadConfirmationEmail = vi.fn();

vi.mock("@/lib/db/leads", () => ({
  insertLead: (...args: unknown[]) => insertLead(...args),
  markLeadNotified: (...args: unknown[]) => markLeadNotified(...args),
}));

vi.mock("@/lib/email/resend", () => ({
  sendLeadNotificationEmail: (...args: unknown[]) => sendLeadNotificationEmail(...args),
  sendLeadConfirmationEmail: (...args: unknown[]) => sendLeadConfirmationEmail(...args),
}));

const validPayload = {
  name: "Priya Sharma",
  businessName: "Sharma Traders",
  phone: "+91 98765 43210",
  email: "priya@example.com",
  businessType: "Retail / Shop",
  message: "Looking for a one-page website for my shop.",
};

function makeRequest(body: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    insertLead.mockReset();
    markLeadNotified.mockReset();
    sendLeadNotificationEmail.mockReset();
    sendLeadConfirmationEmail.mockReset();
  });

  it("rejects invalid form data without touching Supabase or Resend", async () => {
    const { POST } = await import("./route");
    const res = await POST(makeRequest({ ...validPayload, email: "not-an-email" }));

    expect(res.status).toBe(400);
    expect(insertLead).not.toHaveBeenCalled();
    expect(sendLeadNotificationEmail).not.toHaveBeenCalled();
    expect(sendLeadConfirmationEmail).not.toHaveBeenCalled();
  });

  it("silently no-ops when the honeypot field is filled in", async () => {
    const { POST } = await import("./route");
    const res = await POST(makeRequest({ ...validPayload, company_website: "https://spam.example.com" }));

    expect(res.status).toBe(200);
    expect(insertLead).not.toHaveBeenCalled();
    expect(sendLeadNotificationEmail).not.toHaveBeenCalled();
    expect(sendLeadConfirmationEmail).not.toHaveBeenCalled();
  });

  it("saves the lead and sends both the team notification and the submitter confirmation", async () => {
    insertLead.mockResolvedValueOnce({ id: "lead-123" });
    sendLeadNotificationEmail.mockResolvedValueOnce(undefined);
    sendLeadConfirmationEmail.mockResolvedValueOnce(undefined);
    markLeadNotified.mockResolvedValueOnce(undefined);

    const { POST } = await import("./route");
    const res = await POST(makeRequest(validPayload));
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({ ok: true });
    expect(insertLead).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Priya Sharma", businessName: "Sharma Traders" }),
    );
    expect(sendLeadNotificationEmail).toHaveBeenCalledTimes(1);
    expect(sendLeadConfirmationEmail).toHaveBeenCalledTimes(1);
    expect(markLeadNotified).toHaveBeenCalledWith("lead-123");
  });

  it("saves how the person found us, and drops a bad value without losing the enquiry", async () => {
    insertLead.mockResolvedValue({ id: "lead-1" });
    const { POST } = await import("./route");

    await POST(makeRequest({ ...validPayload, source: "google", landingPage: "/works" }));
    expect(insertLead).toHaveBeenLastCalledWith(
      expect.objectContaining({ source: "google", landingPage: "/works" }),
    );

    const res = await POST(makeRequest({ ...validPayload, source: "<b>", landingPage: 7 }));
    expect(res.status).toBe(200);
    expect(insertLead).toHaveBeenLastCalledWith(
      expect.objectContaining({ source: undefined, landingPage: undefined }),
    );
  });

  it("returns 500 and never emails when saving the lead fails", async () => {
    insertLead.mockRejectedValueOnce(new Error("db unreachable"));

    const { POST } = await import("./route");
    const res = await POST(makeRequest(validPayload));

    expect(res.status).toBe(500);
    expect(sendLeadNotificationEmail).not.toHaveBeenCalled();
    expect(sendLeadConfirmationEmail).not.toHaveBeenCalled();
  });

  it("still returns success to the user when the lead is saved but the team notification fails", async () => {
    insertLead.mockResolvedValueOnce({ id: "lead-456" });
    sendLeadNotificationEmail.mockRejectedValueOnce(new Error("resend is down"));
    sendLeadConfirmationEmail.mockResolvedValueOnce(undefined);

    const { POST } = await import("./route");
    const res = await POST(makeRequest(validPayload));
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({ ok: true });
    expect(insertLead).toHaveBeenCalledTimes(1);
    // A failed send must not be mistaken for a successful one.
    expect(markLeadNotified).not.toHaveBeenCalled();
    // The confirmation email is independent — its own success shouldn't be affected.
    expect(sendLeadConfirmationEmail).toHaveBeenCalledTimes(1);
  });

  it("still marks the lead notified when only the submitter confirmation email fails", async () => {
    insertLead.mockResolvedValueOnce({ id: "lead-789" });
    sendLeadNotificationEmail.mockResolvedValueOnce(undefined);
    sendLeadConfirmationEmail.mockRejectedValueOnce(new Error("bad recipient address"));
    markLeadNotified.mockResolvedValueOnce(undefined);

    const { POST } = await import("./route");
    const res = await POST(makeRequest(validPayload));
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({ ok: true });
    expect(markLeadNotified).toHaveBeenCalledWith("lead-789");
  });
});
