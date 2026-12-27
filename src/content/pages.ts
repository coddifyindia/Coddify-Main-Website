import { works } from "@/content/works";

export type SitePage = { path: string; label: string };

/**
 * Every public page. This one list feeds the sitemap and the visitor statistics, so a page that
 * is missing here is neither submitted to Google nor counted.
 * Server only in practice: importing it from a Client Component would ship every project story
 * to the browser.
 */
export const sitePages: SitePage[] = [
  { path: "/", label: "Home" },
  { path: "/works", label: "Our work" },
  ...works.map((work) => ({ path: `/works/${work.id}`, label: `Our work: ${work.name}` })),
  { path: "/privacy", label: "Privacy" },
  { path: "/terms", label: "Terms" },
];

export function isPublicPage(path: string): boolean {
  return sitePages.some((page) => page.path === path);
}

export function pageLabel(path: string): string {
  return sitePages.find((page) => page.path === path)?.label ?? path;
}
