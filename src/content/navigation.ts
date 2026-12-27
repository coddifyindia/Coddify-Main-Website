export type NavLink = { href: string; label: string };

// Root-relative ("/#...") so the links also work from pages other than the home page.
export const navLinks: NavLink[] = [
  { href: "/works", label: "Our work" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Packages" },
  { href: "/#process", label: "How we work" },
  { href: "/#faq", label: "FAQ" },
];

export const legalLinks: NavLink[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];
