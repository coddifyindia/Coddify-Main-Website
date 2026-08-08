export type Service = {
  id: string;
  title: string;
  description: string;
  icon: "LayoutTemplate" | "Globe" | "Database" | "LifeBuoy";
};

export const services: Service[] = [
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "A single, focused page built to convert visitors into enquiries — live in days, not months.",
    icon: "LayoutTemplate",
  },
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Multi-page websites that give your business a complete, credible presence online.",
    icon: "Globe",
  },
  {
    id: "custom-web-apps",
    title: "Custom Web Apps",
    description: "Dashboards, bookings, and databases — dynamic features when a static site isn't enough.",
    icon: "Database",
  },
  {
    id: "ongoing-support",
    title: "Ongoing Support",
    description: "A year of free maintenance and bug fixes, then affordable renewal — we don't disappear after launch.",
    icon: "LifeBuoy",
  },
];
