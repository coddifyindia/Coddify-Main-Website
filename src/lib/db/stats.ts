import "server-only";
import { getPrisma } from "@/lib/db/prisma";
import type { TrafficSource } from "@/lib/stats/sources";

const DAY_MS = 24 * 60 * 60 * 1000;

/** The calendar day in India, as the UTC midnight Postgres expects for a DATE column. */
function indiaDay(daysAgo = 0): Date {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date(Date.now() - daysAgo * DAY_MS),
  );
  return new Date(`${day}T00:00:00Z`);
}

export async function recordEvent(entry: {
  event: "view" | "whatsapp";
  page: string;
  source: TrafficSource;
  isNew: boolean;
}): Promise<void> {
  const key = { day: indiaDay(), page: entry.page, source: entry.source };
  const isView = entry.event === "view";
  const amounts = {
    views: isView ? 1 : 0,
    visits: isView && entry.isNew ? 1 : 0,
    whatsapp: isView ? 0 : 1,
  };

  await getPrisma().siteStat.upsert({
    where: { day_page_source: key },
    create: { ...key, ...amounts },
    update: {
      views: { increment: amounts.views },
      visits: { increment: amounts.visits },
      whatsapp: { increment: amounts.whatsapp },
    },
  });
}

export type StatRow = { key: string; visits: number; views: number; whatsapp: number; enquiries: number };

export type SiteStats = {
  visits: number;
  views: number;
  whatsapp: number;
  enquiries: number;
  /** Enquiries grouped by how the person found us; "unknown" when that wasn't recorded. */
  bySource: StatRow[];
  /** For each page: visits that started there, all views, and enquiries from those visits. */
  byPage: StatRow[];
};

export async function getSiteStats(days: number): Promise<SiteStats> {
  const prisma = getPrisma();
  const since = indiaDay(days - 1);
  // Enquiries carry an exact UTC time, so start from midnight in India (UTC+5:30).
  const sinceTime = new Date(since.getTime() - 5.5 * 60 * 60 * 1000);

  const [stats, leads] = await Promise.all([
    prisma.siteStat.findMany({ where: { day: { gte: since } } }),
    prisma.lead.findMany({
      where: { createdAt: { gte: sinceTime } },
      select: { source: true, landingPage: true },
    }),
  ]);

  const bySource = new Map<string, StatRow>();
  const byPage = new Map<string, StatRow>();
  const add = (map: Map<string, StatRow>, key: string, amounts: Partial<StatRow>) => {
    const row = map.get(key) ?? { key, visits: 0, views: 0, whatsapp: 0, enquiries: 0 };
    row.visits += amounts.visits ?? 0;
    row.views += amounts.views ?? 0;
    row.whatsapp += amounts.whatsapp ?? 0;
    row.enquiries += amounts.enquiries ?? 0;
    map.set(key, row);
  };

  for (const { source, page, visits, views, whatsapp } of stats) {
    add(bySource, source, { visits, views, whatsapp });
    add(byPage, page, { visits, views, whatsapp });
  }
  for (const { source, landingPage } of leads) {
    add(bySource, source ?? "unknown", { enquiries: 1 });
    add(byPage, landingPage ?? "unknown", { enquiries: 1 });
  }

  const sorted = (map: Map<string, StatRow>) =>
    [...map.values()].sort((a, b) => b.visits - a.visits || b.enquiries - a.enquiries || b.views - a.views);

  return {
    visits: stats.reduce((sum, row) => sum + row.visits, 0),
    views: stats.reduce((sum, row) => sum + row.views, 0),
    whatsapp: stats.reduce((sum, row) => sum + row.whatsapp, 0),
    enquiries: leads.length,
    bySource: sorted(bySource),
    byPage: sorted(byPage),
  };
}
