import "server-only";
import { Resend } from "resend";
import { site } from "@/content/site";
import type { NewLead } from "@/lib/db/leads";
import {
  leadConfirmationEmail,
  leadNotificationEmail,
} from "@/lib/email/templates";

let client: Resend | null = null;

function getClient(): Resend {
  // Never prefix this with NEXT_PUBLIC_ — that inlines it into the client-side JS bundle,
  // publicly exposing the API key. This must stay server-only (see "import server-only" above).
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY environment variable.");
  }
  client ??= new Resend(apiKey);
  return client;
}

function fromAddress(): string {
  // Requires coddify.in to be a verified sending domain in Resend — see README.
  const address = process.env.CONTACT_FROM_EMAIL ?? `no-reply@${site.domain}`;
  return `${site.name} Website <${address}>`;
}

// Notifies the Coddify team of a new enquiry. Reply-to is the lead's own email so replying
// from the team's inbox goes straight back to them.
export async function sendLeadNotificationEmail(lead: NewLead): Promise<void> {
  const resend = getClient();
  const { subject, html, text } = leadNotificationEmail(lead);

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: site.contactEmail,
    replyTo: lead.email,
    subject,
    html,
    text,
  });

  if (error) {
    throw error;
  }
}

// Confirms receipt to the person who submitted the form. Reply-to is Coddify's own contact
// email — NOT the lead's address — so a reply from the submitter reaches the team, not a loop
// back to themselves.
export async function sendLeadConfirmationEmail(lead: NewLead): Promise<void> {
  const resend = getClient();
  const { subject, html, text } = leadConfirmationEmail(lead);

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: lead.email,
    replyTo: site.contactEmail,
    subject,
    html,
    text,
  });

  if (error) {
    throw error;
  }
}
