export type PricingTier = {
  id: string;
  name: string;
  price: number | null;
  priceLabel: string;
  delivery: string;
  description: string;
  features: string[];
  poweredBy: string;
  highlighted?: boolean;
  ctaLabel: string;
};

export type Addon = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export const gstNote = "+ GST";

export const maintenance = {
  freeYears: 1,
  headline: "1 year of free maintenance & bug fixes on every website",
  description:
    "If something breaks on the features we built for you, we fix it — free — for a full year after launch.",
  renewalPrice: 999,
  renewalPeriod: "year",
  renewalNote:
    "After your free year, continue maintenance for just ₹999/year, paid upfront. No monthly billing, no pressure to renew.",
};

export const paymentTerms = {
  headline: "No advance payment — pay only when you're happy",
  note: "We finish the work, you review it and ask for any changes, and you pay after you confirm it's complete.",
};

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter Website",
    price: 10000,
    priceLabel: "₹10,000",
    delivery: "7-day delivery",
    description:
      "A focused single-page website to get a small business online fast, with a way to see every enquiry that comes in.",
    features: [
      "1-page responsive website",
      "WhatsApp click-to-chat button",
      "Contact form with instant email notification",
      "Private admin login to view every enquiry",
      "Basic on-page SEO",
    ],
    poweredBy: "Built on Prisma + Vercel Postgres — lightweight and fast to run.",
    ctaLabel: "Start with Starter",
  },
  {
    id: "business",
    name: "Business Website",
    price: 14000,
    priceLabel: "₹14,000",
    delivery: "10-day delivery",
    description:
      "A complete multi-page website for a business ready to look established, with a proper dashboard for managing leads.",
    features: [
      "Up to 5 pages, custom design",
      "Google Business Profile setup",
      "Admin dashboard: search, filter, and export enquiries",
      "Basic analytics setup",
      "Everything in Starter",
    ],
    poweredBy: "Backed by a custom Supabase database with structured, queryable data.",
    highlighted: true,
    ctaLabel: "Choose Business",
  },
  {
    id: "premium",
    name: "Premium Website",
    price: 19999,
    priceLabel: "₹19,999",
    delivery: "10–14 day delivery",
    description:
      "A fully custom site for businesses that need dynamic content, bookings, or payments built in from day one.",
    features: [
      "Fully custom design, no templates",
      "Dynamic content / blog via CMS",
      "Booking or payment integration ready",
      "Advanced SEO setup",
      "Everything in Business",
    ],
    poweredBy: "Full Supabase stack — database, auth, and storage as needed.",
    ctaLabel: "Go Premium",
  },
  {
    id: "custom",
    name: "Custom / Enterprise",
    price: null,
    priceLabel: "Let's talk",
    delivery: "Timeline scoped per project",
    description:
      "Multi-location businesses, e-commerce, or anything that doesn't fit a fixed package — we'll scope it with you.",
    features: [
      "Multi-site or e-commerce builds",
      "Complex third-party integrations",
      "Dedicated project scoping call",
      "Everything in Premium",
    ],
    poweredBy: "Stack chosen to fit the project.",
    ctaLabel: "Get a custom quote",
  },
];

// Prices are graded by build effort — a Google listing or social kit is content/config work,
// while payments or booking involve real integration, testing, and ongoing edge cases.
// TODO: confirm these — proposed defaults, not yet locked in like the tier pricing above.
export const addons: Addon[] = [
  {
    id: "gmb",
    name: "Google Business Profile Setup",
    description: "Get found on Google Search and Maps with a fully optimized local listing.",
    price: 1499,
  },
  {
    id: "social",
    name: "Social Media Setup Kit",
    description: "Branded profile images, cover photos, and bio copy for your social pages.",
    price: 1499,
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business Integration",
    description: "Click-to-chat and business API setup so leads reach you where you already are.",
    price: 1999,
  },
  {
    id: "language",
    name: "Hindi / Regional Language Toggle",
    description: "Reach more customers with a bilingual version of your site.",
    price: 1999,
  },
  {
    id: "dashboard",
    name: "Lead Management Dashboard",
    description: "A private dashboard to track, tag, and follow up on every enquiry.",
    price: 2499,
  },
  {
    id: "blog",
    name: "Blog / CMS Module",
    description: "Publish updates, offers, and articles without touching code.",
    price: 2499,
  },
  {
    id: "booking",
    name: "Booking / Appointment System",
    description: "Let customers book a slot with you directly — great for clinics, salons, and services.",
    price: 2999,
  },
  {
    id: "payments",
    name: "Razorpay Payment Integration",
    description: "Accept payments or booking deposits directly from your website.",
    price: 2999,
  },
];
