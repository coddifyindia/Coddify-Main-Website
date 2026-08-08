import "server-only";
import { site } from "@/content/site";
import type { NewLead } from "@/lib/db/leads";

const BRAND_NAVY = "#0f2a43";
const BRAND_TEAL = "#0d9488";
const BRAND_SLATE = "#475569";
const BRAND_BORDER = "#e2e8f0";
const BRAND_BG = "#f8fafc";

function layout(bodyHtml: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:${BRAND_BG};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND_BG};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;border:1px solid ${BRAND_BORDER};overflow:hidden;">
            <tr>
              <td style="background:${BRAND_NAVY};padding:24px 32px;">
                <span style="font-size:20px;font-weight:800;color:#ffffff;">
                  ${site.name}<span style="color:${BRAND_TEAL};">.in</span>
                </span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;color:${BRAND_NAVY};font-size:15px;line-height:1.6;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;border-top:1px solid ${BRAND_BORDER};color:${BRAND_SLATE};font-size:12px;">
                ${site.name} &middot; ${site.domain}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function detailRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:6px 0;color:${BRAND_SLATE};font-size:13px;width:120px;vertical-align:top;">${label}</td>
    <td style="padding:6px 0;color:${BRAND_NAVY};font-size:14px;">${value}</td>
  </tr>`;
}

export function leadNotificationEmail(lead: NewLead): { subject: string; html: string; text: string } {
  const subject = `New enquiry from ${lead.businessName}`;
  const safeEmail = escapeHtml(lead.email);

  const html = layout(`
    <h1 style="margin:0 0 16px;font-size:18px;font-weight:800;">New website enquiry</h1>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
      ${detailRow("Name", escapeHtml(lead.name))}
      ${detailRow("Business", escapeHtml(lead.businessName))}
      ${detailRow("Phone", escapeHtml(lead.phone))}
      ${detailRow("Email", `<a href="mailto:${safeEmail}" style="color:${BRAND_TEAL};">${safeEmail}</a>`)}
      ${detailRow("Business type", escapeHtml(lead.businessType))}
    </table>
    <p style="margin:0 0 6px;font-size:13px;color:${BRAND_SLATE};">Message</p>
    <p style="margin:0;padding:12px 16px;background:${BRAND_BG};border-radius:8px;white-space:pre-wrap;">${escapeHtml(lead.message)}</p>
  `);

  const text = [
    `New enquiry from ${lead.businessName}`,
    "",
    `Name: ${lead.name}`,
    `Business: ${lead.businessName}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Business type: ${lead.businessType}`,
    "",
    lead.message,
  ].join("\n");

  return { subject, html, text };
}

export function leadConfirmationEmail(lead: NewLead): { subject: string; html: string; text: string } {
  const subject = `We've received your enquiry — ${site.name}`;
  const firstName = escapeHtml(lead.name.split(" ")[0]);
  const waLine = site.whatsappNumber
    ? `<p style="margin:16px 0 0;">Prefer WhatsApp? Message us any time — we're just as reachable there.</p>`
    : "";

  const html = layout(`
    <h1 style="margin:0 0 12px;font-size:18px;font-weight:800;">Thanks, ${firstName} — we've got it!</h1>
    <p style="margin:0 0 12px;">
      We've received your enquiry for <strong>${escapeHtml(lead.businessName)}</strong> and someone from
      ${site.name} will get back to you within 24 hours.
    </p>
    <p style="margin:0 0 6px;font-size:13px;color:${BRAND_SLATE};">What you told us</p>
    <p style="margin:0;padding:12px 16px;background:${BRAND_BG};border-radius:8px;white-space:pre-wrap;">${escapeHtml(lead.message)}</p>
    ${waLine}
    <p style="margin:20px 0 0;color:${BRAND_SLATE};font-size:13px;">
      Reply to this email any time — it goes straight to the ${site.name} team.
    </p>
  `);

  const text = [
    `Thanks, ${lead.name.split(" ")[0]} — we've got it!`,
    "",
    `We've received your enquiry for ${lead.businessName} and someone from ${site.name} will get`,
    "back to you within 24 hours.",
    "",
    "What you told us:",
    lead.message,
    "",
    "Reply to this email any time — it goes straight to the " + site.name + " team.",
  ].join("\n");

  return { subject, html, text };
}
