import { NextResponse } from "next/server";
import { attributionSchema } from "@/lib/validations/attribution";
import { contactFormSchema } from "@/lib/validations/contact";
import { insertLead, markLeadNotified } from "@/lib/db/leads";
import { sendLeadConfirmationEmail, sendLeadNotificationEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  // Honeypot tripped: pretend success so bots don't learn anything, but do no real work.
  if (parsed.data.company_website) {
    return NextResponse.json({ ok: true });
  }

  const { name, businessName, phone, email, businessType, message } = parsed.data;
  const attribution = attributionSchema.parse(body);
  const lead = { name, businessName, phone, email, businessType, message, ...attribution };

  let leadId: string;
  try {
    const inserted = await insertLead(lead);
    leadId = inserted.id;
  } catch (error) {
    console.error("Failed to save lead to Supabase", error);
    return NextResponse.json(
      { error: "Could not save your enquiry right now. Please try again shortly." },
      { status: 500 },
    );
  }

  // The lead is safely stored. An email hiccup from here on must not look like
  // a failure to the person who just submitted the form — each send is independent
  // so a failed confirmation email doesn't skip the team notification, or vice versa.
  const [notification, confirmation] = await Promise.allSettled([
    sendLeadNotificationEmail(lead),
    sendLeadConfirmationEmail(lead),
  ]);

  if (notification.status === "fulfilled") {
    await markLeadNotified(leadId);
  } else {
    console.error("Lead saved but team notification email failed", leadId, notification.reason);
  }

  if (confirmation.status === "rejected") {
    console.error("Lead saved but confirmation email to submitter failed", leadId, confirmation.reason);
  }

  return NextResponse.json({ ok: true });
}
