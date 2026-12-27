import { z } from "zod";
import { isPublicPage } from "@/content/pages";
import { recordEvent } from "@/lib/db/stats";
import { trafficSources } from "@/lib/stats/sources";

const visitSchema = z.object({
  event: z.enum(["view", "whatsapp"]),
  page: z.string().refine(isPublicPage),
  source: z.enum(trafficSources),
  isNew: z.boolean(),
});

const botPattern = /bot|crawl|spider|slurp|headless|lighthouse|preview|curl|wget|python|monitor/i;

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  const userAgent = request.headers.get("user-agent") ?? "";
  if ((site && site !== "same-origin") || !userAgent || botPattern.test(userAgent)) {
    return new Response(null, { status: 204 });
  }

  const parsed = visitSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return new Response(null, { status: 400 });
  }

  try {
    await recordEvent(parsed.data);
  } catch (error) {
    console.error("Failed to count a visit", error);
    return new Response(null, { status: 500 });
  }

  return new Response(null, { status: 204 });
}
