export type Differentiator = {
  title: string;
  description: string;
  icon: "IndianRupee" | "Zap" | "MessagesSquare" | "HeartHandshake";
};

export const differentiators: Differentiator[] = [
  {
    title: "Priced for the Indian market",
    description: "No inflated agency rates — our packages start where freelancer pricing does, without cutting corners.",
    icon: "IndianRupee",
  },
  {
    title: "Modern tech, faster delivery",
    description: "We build on the same stack fast-growing startups use, so dynamic features cost less and ship quicker.",
    icon: "Zap",
  },
  {
    title: "WhatsApp-first communication",
    description: "Reach us the way you already talk to customers — no ticket systems, no waiting on email.",
    icon: "MessagesSquare",
  },
  {
    title: "We stay around after launch",
    description: "A full year of free maintenance means we're invested in your site working, not just shipping it.",
    icon: "HeartHandshake",
  },
];
