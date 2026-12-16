// The six steps from the "How we work" deck. `owner` says who acts at that step.
export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  owner: "you" | "we";
  icon: "ClipboardList" | "Images" | "Code2" | "MessageSquareText" | "Globe" | "PackageCheck";
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Requirement",
    description: "You tell us what you need — on a quick call or WhatsApp.",
    owner: "you",
    icon: "ClipboardList",
  },
  {
    step: 2,
    title: "References",
    description: "You share a few websites you like, so we know the look you want.",
    owner: "you",
    icon: "Images",
  },
  {
    step: 3,
    title: "Development",
    description: "We build your website from scratch in 7–\u206010 days.",
    owner: "we",
    icon: "Code2",
  },
  {
    step: 4,
    title: "Review",
    description: "You check everything and ask for changes until it's right.",
    owner: "you",
    icon: "MessageSquareText",
  },
  {
    step: 5,
    title: "Domain and backend",
    description: "We connect your domain, database and backend, and test it end to end.",
    owner: "we",
    icon: "Globe",
  },
  {
    step: 6,
    title: "Handover",
    description: "We hand over the finished website. Then you pay — never before.",
    owner: "we",
    icon: "PackageCheck",
  },
];
