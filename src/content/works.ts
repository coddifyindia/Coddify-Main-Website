import type { StaticImageData } from "next/image";
import bgOverseas from "./works/bg-overseas.webp";
import coddify from "./works/coddify.webp";
import f1Media from "./works/f1-media.webp";
import geardown from "./works/geardown.webp";
import realValuePromoters from "./works/real-value-promoters.webp";
import storyframes from "./works/storyframes.webp";

// Finished, live projects only. Add a new one here (screenshot at 1600x1000 in ./works).
export type Work = {
  id: string;
  name: string;
  kind: "Client project" | "Our own site";
  category: string;
  description: string;
  url: string;
  domain: string;
  image: StaticImageData;
  /** What this kind of site has to get right. Facts only: no invented client history or results. */
  challenge: string;
  built: { title: string; description: string }[];
  /** Real words from the client, used with their OK. The section stays hidden until this is set. */
  quote?: { text: string; name: string; role: string };
};

export const worksPage = {
  eyebrow: "Our work",
  title: "Websites we've built,",
  titleHighlight: "live right now.",
  description:
    "Shops, a members platform, an agency site and a property site. See what each one needed and what we built.",
  metaTitle: "Our work — Coddify",
  metaDescription:
    "Websites built by Coddify for Indian businesses: online shops, a members platform, a marketing agency site and a property site. All live to visit.",
  ctaTitle: "Want yours on this page?",
  ctaDescription:
    "Tell us what your business needs. We'll reply within 24 hours with a clear quote, and you pay nothing in advance.",
} as const;

export const works: Work[] = [
  {
    id: "bg-overseas",
    name: "BG Overseas",
    kind: "Client project",
    category: "Members platform",
    description: "A business networking platform with sign-up, payments and private chat.",
    url: "https://www.bgoverseas.com",
    domain: "bgoverseas.com",
    image: bgOverseas,
    challenge:
      "Business owners, freelancers and Instagram creators all join the same network, but each has different details to give. The team also needs to approve every member, take a joining fee and talk to people privately, all in one place.",
    built: [
      {
        title: "A join form for each member type",
        description: "Businesses, freelancers and creators each see only the questions that apply to them.",
      },
      {
        title: "Approval by the team",
        description: "New members are reviewed before they get full access.",
      },
      {
        title: "Online payment",
        description: "Members pay the one-time joining fee online and get an invoice.",
      },
      {
        title: "Private chat",
        description: "Approved members talk to the BG Overseas team inside the site.",
      },
      {
        title: "An admin area",
        description: "The team manages members, requests, payments and page text without a developer.",
      },
    ],
  },
  {
    id: "storyframes",
    name: "StoryFrames",
    kind: "Client project",
    category: "Online shop",
    description: "A frames shop: upload a photo, pick a frame and order it online.",
    url: "https://www.storyframes.in",
    domain: "storyframes.in",
    image: storyframes,
    challenge:
      "A custom frame is personal. Before anyone can pay, the shop needs their photo and the right size, and asking for those one message at a time is slow. Ordering has to feel as easy as buying a ready-made frame.",
    built: [
      {
        title: "Create your own frame",
        description: "Upload a photo, choose a size, then add your details and pay: three steps on one page.",
      },
      {
        title: "A ready-made collection",
        description: "Framed prints with clear prices, offers and delivery details.",
      },
      {
        title: "Payment the way people prefer",
        description: "UPI, card and cash on delivery.",
      },
      {
        title: "The story behind the shop",
        description: "Pages about the craft and the Coimbatore workshop, plus clear shop policies.",
      },
    ],
  },
  {
    id: "geardown",
    name: "GearDown",
    kind: "Client project",
    category: "Online shop",
    description: "An online store for car and bike accessories, with offers and checkout.",
    url: "https://www.geardown.in",
    domain: "geardown.in",
    image: geardown,
    challenge:
      "Car and bike owners shop for different things, and they want to know a product is worth it before they buy. The store has to get each person to the right product quickly and make offers easy to use.",
    built: [
      {
        title: "Separate car and bike sections",
        description: "Shoppers go straight to their own section, or browse by collection.",
      },
      {
        title: "Product pages that sell",
        description: "Photos, prices and details, with a Buy Now button close by.",
      },
      {
        title: "Offers with a code",
        description: "Sale banners on the home page, with discount codes used at checkout.",
      },
      {
        title: "Accounts and wishlists",
        description: "Customers can see their orders and save products for later.",
      },
    ],
  },
  {
    id: "real-value-promoters",
    name: "Real Value Promoters",
    kind: "Client project",
    category: "Property website",
    description: "Plots and villas across Tamil Nadu, with property search and site-visit bookings.",
    url: "https://www.realvaluepromoters.com",
    domain: "realvaluepromoters.com",
    image: realValuePromoters,
    challenge:
      "Buying land is a big decision. Buyers compare several projects, ask what they can afford and talk to family before they visit. The site has to answer those questions, and every enquiry has to reach the team.",
    built: [
      {
        title: "Property search",
        description: "Filter plots, villas and farm land by city and type.",
      },
      {
        title: "A shortlist to share",
        description: "Save projects, compare them side by side and send the list to family.",
      },
      {
        title: "A loan and EMI calculator",
        description: "Buyers see a monthly cost on projects with a fixed price.",
      },
      {
        title: "Site-visit requests",
        description: "A short form on every project, with call and WhatsApp buttons always within reach on phones.",
      },
      {
        title: "An admin area",
        description: "The team follows up enquiries and updates projects and photos themselves.",
      },
    ],
  },
  {
    id: "f1-media",
    name: "F1 Media",
    kind: "Client project",
    category: "Agency website",
    description: "A marketing agency's site, built to turn visitors into booked calls.",
    url: "https://www.f1media.in",
    domain: "f1media.in",
    image: f1Media,
    challenge:
      "People judge a marketing agency by its own website. In one visit it has to show what the agency does, who it works with and how to start a conversation.",
    built: [
      {
        title: "One focused page",
        description: "Services, approach, clients and contact, in the order a new visitor needs them.",
      },
      {
        title: "Every service explained",
        description: "Each one has a single plain line, from social media to paid ads.",
      },
      {
        title: "A client logo wall",
        description: "Brands the agency works with, shown together.",
      },
      {
        title: "Straight to WhatsApp",
        description: "The Book a Call buttons open a WhatsApp chat, so there is no form to fill in.",
      },
    ],
  },
  {
    id: "coddify",
    name: "Coddify",
    kind: "Our own site",
    category: "Business website",
    description: "The site you're on now, built from scratch the same way we build yours.",
    url: "https://coddify.in",
    domain: "coddify.in",
    image: coddify,
    challenge:
      "Small business owners want to know three things before they contact a web agency: what it costs, how long it takes and what happens if they don't like the result. We wanted our own site to answer all three openly.",
    built: [
      {
        title: "Prices in the open",
        description: "Every package and add-on is listed with its price.",
      },
      {
        title: "The process, step by step",
        description: "Each step says what you do and what we do.",
      },
      {
        title: "A short enquiry form",
        description: "It checks details as you go and sends your enquiry straight to us.",
      },
      {
        title: "Custom code, no template",
        description: "Designed and built from scratch, the same way we build for clients.",
      },
    ],
  },
];

export function getWork(id: string): Work | undefined {
  return works.find((work) => work.id === id);
}
