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
};

export const worksPage = {
  eyebrow: "Our work",
  title: "Websites we've built,",
  titleHighlight: "live right now.",
  description:
    "Shops, a members platform, an agency site and a property site. Open any of them and try it yourself.",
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
  },
];
