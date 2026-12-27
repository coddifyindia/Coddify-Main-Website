// Where a visit came from. A short fixed list on purpose: the browser works out the group and
// sends only that, so the full address someone came from never reaches our server.
export const trafficSources = [
  "google",
  "other-search",
  "ai-assistant",
  "instagram",
  "facebook",
  "whatsapp",
  "linkedin",
  "youtube",
  "email",
  "other-site",
  "direct",
] as const;

export type TrafficSource = (typeof trafficSources)[number];

export const sourceLabels: Record<TrafficSource, string> = {
  google: "Google",
  "other-search": "Other search engines",
  "ai-assistant": "ChatGPT and other AI assistants",
  instagram: "Instagram",
  facebook: "Facebook",
  whatsapp: "WhatsApp",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  email: "Email",
  "other-site": "Another website",
  direct: "Typed the address or opened from an app",
};

// First match wins, so Gmail and Gemini are listed before Google itself.
const rules: [RegExp, TrafficSource][] = [
  [/(^|\.)mail\.|(^|\.)outlook\.|^com\.google\.android\.gm$|^(e-?mail|newsletter|gmail)$/, "email"],
  [/(^|\.)(chatgpt|openai|claude|perplexity)\.|^(gemini|copilot)\.|^(chatgpt|claude|gemini)$/, "ai-assistant"],
  [/(^|\.)google\.|^com\.google\.|^google$/, "google"],
  [/(^|\.)(bing|duckduckgo|yahoo|ecosia|yandex|brave)\.|^bing$/, "other-search"],
  [/(^|\.)instagram(\.|$)|^ig$/, "instagram"],
  [/(^|\.)(facebook|fb)(\.|$)/, "facebook"],
  [/(^|\.)(whatsapp|wa)(\.|$)/, "whatsapp"],
  [/(^|\.)linkedin(\.|$)|^lnkd\.in$/, "linkedin"],
  [/(^|\.)youtube(\.|$)|^youtu\.be$/, "youtube"],
];

function match(value: string): TrafficSource {
  return rules.find(([pattern]) => pattern.test(value))?.[1] ?? "other-site";
}

/**
 * Groups a visit by its `utm_source` tag if the link had one, otherwise by the site it came from.
 * WhatsApp and most apps send no referrer, so links shared there need `?utm_source=whatsapp`.
 */
export function detectSource(referrer: string, search: string, ownHost: string): TrafficSource {
  const tag = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
  if (tag) return match(tag);

  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return host === ownHost ? "direct" : match(host);
  } catch {
    return "direct";
  }
}
