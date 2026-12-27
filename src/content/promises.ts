// Coddify's three delivery promises, from the "How we work" deck.
// Shown in the hero; change them here, not in the component.
export type BrandPromise = {
  title: string;
  description: string;
  icon: "CalendarClock" | "RefreshCcw" | "Wallet";
};

export const promises: BrandPromise[] = [
  {
    title: "Live in 7–10 days",
    description: "Most websites are built and ready for your review within 7–10 days.",
    icon: "CalendarClock",
  },
  {
    title: "Revisions until you're happy",
    description: "Check every page and ask for changes until it's right.",
    icon: "RefreshCcw",
  },
  {
    title: "No advance payment",
    description: "You pay only after the work is done and you've approved it.",
    icon: "Wallet",
  },
];

export const hero = {
  eyebrow: "Web design for Indian businesses",
  title: "Custom websites, built from scratch",
  // \u2060 and \u00a0 stop a line break inside "7–10 days".
  titleHighlight: "and live in 7–\u206010\u00a0days.",
  description:
    "No templates and no advance payment. Tell us what you need, review the finished site, ask for changes until you're happy, and pay only at the end.",
} as const;
