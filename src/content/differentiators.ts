export type Differentiator = {
  title: string;
  description: string;
  icon: "IndianRupee" | "Code" | "MessagesSquare" | "HeartHandshake";
};

export const differentiators: Differentiator[] = [
  {
    title: "Priced for the Indian market",
    description: "No inflated agency rates — our packages start where freelancer pricing does, without cutting corners.",
    icon: "IndianRupee",
  },
  {
    title: "No templates, fully custom code",
    description: "Your website isn't a copy of anyone else's — every page is coded around your business, on the same modern stack startups use.",
    icon: "Code",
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
