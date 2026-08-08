export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  icon: "MessageCircle" | "PenTool" | "Code2" | "Rocket" | "ShieldCheck";
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discover",
    description: "A quick call or WhatsApp chat to understand your business and what you need your website to do.",
    icon: "MessageCircle",
  },
  {
    step: 2,
    title: "Design",
    description: "We share a design direction for your review before any code is written.",
    icon: "PenTool",
  },
  {
    step: 3,
    title: "Build",
    description: "Your site is built on modern, reliable technology — fast to load, easy to maintain.",
    icon: "Code2",
  },
  {
    step: 4,
    title: "Launch",
    description: "We go live on your domain, connected and tested end to end.",
    icon: "Rocket",
  },
  {
    step: 5,
    title: "Support",
    description: "A full year of free maintenance and bug fixes — we stay reachable after launch.",
    icon: "ShieldCheck",
  },
];
