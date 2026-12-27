import { timingSafeEqual } from "node:crypto";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkAsTeam } from "@/components/analytics/MarkAsTeam";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { pageLabel } from "@/content/pages";
import { getSiteStats } from "@/lib/db/stats";
import { sourceLabels, type TrafficSource } from "@/lib/stats/sources";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Visitor statistics — Coddify",
  robots: { index: false, follow: false },
  // The key is in the address, so never pass it on to another site.
  referrer: "no-referrer",
};

const ranges = [7, 30, 90];

function isValidKey(key: string): boolean {
  const expected = Buffer.from(process.env.STATS_KEY ?? "");
  const given = Buffer.from(key);
  return expected.length > 0 && expected.length === given.length && timingSafeEqual(expected, given);
}

function count(value: number): string {
  return value.toLocaleString("en-IN");
}

function rate(enquiries: number, visits: number): string {
  return visits > 0 ? `${((enquiries / visits) * 100).toFixed(1)}%` : "–";
}

function sourceLabel(key: string): string {
  return sourceLabels[key as TrafficSource] ?? "Not recorded";
}

export default async function StatsPage({ params, searchParams }: PageProps<"/stats/[key]">) {
  const { key } = await params;
  if (!isValidKey(key)) notFound();

  const asked = Number((await searchParams).days);
  const days = ranges.includes(asked) ? asked : 30;
  const stats = await getSiteStats(days);

  // Enquiries from before counting began have no visit to compare them with.
  const unrecorded = stats.bySource.find((row) => row.key === "unknown")?.enquiries ?? 0;

  const tiles = [
    { label: "Visits", value: count(stats.visits) },
    { label: "Enquiry forms sent", value: count(stats.enquiries) },
    { label: "WhatsApp taps", value: count(stats.whatsapp) },
    { label: "Visits that sent the form", value: rate(stats.enquiries - unrecorded, stats.visits) },
  ];

  return (
    <main className="flex-1 py-10 sm:py-14">
      <MarkAsTeam />
      <Container className="flex flex-col gap-8">
        <Link href="/" aria-label="Coddify home" className="w-fit">
          <Logo />
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-brand-ink-900">
            Visitor statistics
          </h1>
          <nav aria-label="Period" className="flex gap-2">
            {ranges.map((range) => (
              <Link
                key={range}
                href={`/stats/${key}?days=${range}`}
                prefetch={false}
                aria-current={range === days ? "page" : undefined}
                className={cn(
                  "rounded-full border px-4 py-2.5 text-sm font-semibold",
                  range === days
                    ? "border-brand-violet-600 bg-brand-violet-600 text-white"
                    : "border-brand-border bg-white text-brand-ink-900 hover:border-brand-violet-400",
                )}
              >
                {range} days
              </Link>
            ))}
          </nav>
        </div>

        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className="flex flex-col-reverse justify-end gap-1 rounded-2xl border border-brand-border bg-white p-5"
            >
              <dt className="text-sm text-brand-muted-600">{tile.label}</dt>
              <dd className="font-heading text-3xl font-bold text-brand-ink-900">{tile.value}</dd>
            </div>
          ))}
        </dl>

        <StatsTable
          title="How people found us"
          columns={["Came from", "Visits", "WhatsApp", "Forms"]}
          rows={stats.bySource.map((row) => ({
            key: row.key,
            label: sourceLabel(row.key),
            values: [count(row.visits), count(row.whatsapp), count(row.enquiries)],
          }))}
        />
        <StatsTable
          title="Which pages they opened"
          columns={["Page", "Views", "WhatsApp", "Forms"]}
          rows={stats.byPage.map((row) => ({
            key: row.key,
            label: row.key === "unknown" ? "Not recorded" : pageLabel(row.key),
            values: [count(row.views), count(row.whatsapp), count(row.enquiries)],
          }))}
        />

        <p className="max-w-2xl text-sm text-brand-muted-600">
          Counting began on 28 December 2026. A WhatsApp tap means the chat was opened, not that a message was sent. In the pages table, a form counts for the page where that visit started. Your own visits aren&apos;t counted in a browser that has
          opened this page. To see visits from a WhatsApp or Instagram post, share the link as
          coddify.in/?utm_source=whatsapp or coddify.in/?utm_source=instagram.
        </p>
      </Container>
    </main>
  );
}

type TableRow = { key: string; label: string; values: string[] };

function StatsTable({ title, columns, rows }: { title: string; columns: string[]; rows: TableRow[] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-heading text-lg font-bold text-brand-ink-900">{title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-brand-border align-bottom text-brand-muted-600">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={cn(
                    "px-2 py-3 font-medium first:pl-4 last:pr-4 sm:w-1/5 sm:px-5 sm:first:w-2/5 sm:first:pl-5 sm:last:pr-5",
                    index > 0 && "text-right",
                  )}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border text-brand-ink-900 tabular-nums">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-6 text-brand-muted-600 sm:px-5">
                  No visits counted in this period yet. New visits show up here straight away.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.key}>
                  <th scope="row" className="px-4 py-3 font-medium sm:px-5">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={columns[index + 1]} className="px-2 py-3 text-right last:pr-4 sm:px-5 sm:last:pr-5">
                      {value}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
