import { detectSource, type TrafficSource } from "@/lib/stats/sources";

export type Visit = { source: TrafficSource; landingPage: string };

const VISIT_KEY = "coddify-visit";
const TEAM_KEY = "coddify-team";

/**
 * The current visit, remembered in this tab only (sessionStorage) and gone when it closes.
 * `isNew` is true on the first page of the visit. Storage can be blocked by the browser, in
 * which case each page simply looks like a new visit.
 */
export function currentVisit(path: string): Visit & { isNew: boolean } {
  try {
    const saved = sessionStorage.getItem(VISIT_KEY);
    if (saved) return { ...(JSON.parse(saved) as Visit), isNew: false };
  } catch {
    // Fall through and treat it as a new visit.
  }

  const visit: Visit = {
    source: detectSource(document.referrer, window.location.search, window.location.hostname),
    landingPage: path,
  };
  try {
    sessionStorage.setItem(VISIT_KEY, JSON.stringify(visit));
  } catch {
    // Nothing to do: the visit is still counted.
  }

  // A link opened in a new tab from our own site continues a visit rather than starting one.
  const fromOwnSite = document.referrer.startsWith(`${window.location.origin}/`);
  return { ...visit, isNew: !fromOwnSite };
}

/**
 * Adds one to a daily total. The server keeps the list of public pages and ignores anything
 * else, such as a 404.
 */
export function count(event: "view" | "whatsapp", page: string): void {
  if (page.startsWith("/stats/") || navigator.webdriver || isTeam()) return;

  const { source, isNew } = currentVisit(page);
  fetch("/api/visit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, page, source, isNew }),
    keepalive: true,
  }).catch(() => {
    // A missed count must never bother the visitor.
  });
}

/** Browsers that have opened the statistics page belong to the team and aren't counted. */
export function markAsTeam(): void {
  try {
    localStorage.setItem(TEAM_KEY, "1");
  } catch {
    // Without storage our own visits are counted, which is harmless.
  }
}

export function isTeam(): boolean {
  try {
    return localStorage.getItem(TEAM_KEY) === "1";
  } catch {
    return false;
  }
}
