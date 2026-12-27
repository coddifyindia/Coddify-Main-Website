export const site = {
  name: "Coddify",
  domain: "coddify.in",
  url: "https://coddify.in",
  tagline: "Custom websites for Indian businesses, live in 7–10 days.",
  subTagline:
    "No templates, revisions until you're happy, and no advance payment — you pay only when it's done.",
  description:
    "Coddify builds fast, affordable, professional websites for Indian small businesses — landing pages, business sites, and custom web apps with WhatsApp, Google Business, and payment integrations built in.",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "coddify.india@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+91 93610 45774",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER,
  location: "India",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  },
} as const;

export function whatsappLink(
  message = "Hi Coddify, I'd like to know more about your website packages.",
) {
  const digits = site.whatsappNumber?.replace(/[^\d]/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
