import { z } from "zod";
import { isPublicPage } from "@/content/pages";
import { trafficSources } from "@/lib/stats/sources";

// Sent along with the form by the browser. Kept apart from the form's own schema because a bad
// value here must be dropped quietly, never stop someone's enquiry.
export const attributionSchema = z.object({
  source: z.enum(trafficSources).optional().catch(undefined),
  landingPage: z.string().refine(isPublicPage).optional().catch(undefined),
});

export type Attribution = z.infer<typeof attributionSchema>;
