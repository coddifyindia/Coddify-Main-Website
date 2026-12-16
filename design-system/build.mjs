// Generates tokens.css, tailwind.css and tokens.ts from tokens.json (the single source).
// Run: node design-system/build.mjs   (or: npm run tokens)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const t = JSON.parse(readFileSync(join(here, "tokens.json"), "utf8"));
const [first, ...others] = t.color.themes.map((th) => th.id);
const head = "/* Coddify design system: GENERATED from tokens.json by build.mjs. Do not edit by hand. */\n";

const colorValue = (tok, theme) =>
  typeof tok.value === "string" ? tok.value : (tok.value[theme] ?? tok.value[first]);
const themed = t.color.tokens.filter((c) => typeof c.value === "object");
const families = ["spacing", "radius", "shadow", "layout"].filter((f) => t[f]);

// 1. Plain CSS custom properties: works in any page (quotes, artifacts, emails), no build step.
let css = head + "\n:root,\n[data-theme=\"" + first + "\"] {\n";
for (const c of t.color.tokens) css += `  --${c.name}: ${colorValue(c, first)};\n`;
css += "}\n";
for (const th of others) {
  css += `\n/* "${th}" theme: put data-theme="${th}" or class="theme-${th}" on any element; everything inside flips. */\n`;
  css += `[data-theme="${th}"],\n.theme-${th} {\n`;
  for (const c of themed) css += `  --${c.name}: ${colorValue(c, th)};\n`;
  css += `  color-scheme: dark;\n  background-color: var(--bg);\n  color: var(--fg);\n}\n`;
}
css += "\n:root {\n";
for (const [k, v] of Object.entries(t.type.families)) css += `  --font-${k}: ${v};\n`;
for (const f of families) for (const tok of t[f].tokens) css += `  --${tok.name}: ${tok.value};\n`;
css += "}\n\n/* Type styles as classes: class=\"type-h2\" etc. */\n";
for (const g of t.type.groups)
  for (const s of g.styles) {
    css += `.type-${s.name} { font-family: var(--font-${s.family ?? g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight};${s.letterSpacing ? ` letter-spacing: ${s.letterSpacing};` : ""} }\n`;
  }
writeFileSync(join(here, "tokens.css"), css);

// 2. Tailwind v4 preset: maps the same variables into Tailwind's theme namespaces.
let tw = head + "/* Use: @import \"tailwindcss\"; @import \"<path>/design-system/tailwind.css\"; */\n@import \"./tokens.css\";\n\n";
// Colours are `inline` var() references so a .theme-ink section flips them at runtime.
tw += "@theme inline {\n";
for (const c of t.color.tokens) tw += `  --color-${c.name}: var(--${c.name});\n`;
tw += "}\n\n";
// Everything else is static, so it goes in as literal values (Tailwind's own namespaces:
// --font-*, --radius-*, --shadow-*, --text-*, --container-*). Classes: font-sans, rounded-lg,
// shadow-action, text-h2, max-w-doc ...
tw += "@theme {\n";
for (const [k, v] of Object.entries(t.type.families)) tw += `  --font-${k}: ${v};\n`;
tw += `  --font-heading: ${t.type.families.sans};\n\n`;
for (const tok of t.radius.tokens) tw += `  --${tok.name}: ${tok.value};\n`;
tw += "\n";
for (const tok of t.shadow.tokens) tw += `  --${tok.name}: ${tok.value};\n`;
tw += "\n";
for (const g of t.type.groups)
  for (const s of g.styles) {
    if (s.family && s.family !== "sans") continue;
    tw += `  --text-${s.name}: ${s.fontSize};\n  --text-${s.name}--line-height: ${s.lineHeight};\n  --text-${s.name}--font-weight: ${s.fontWeight};\n`;
    if (s.letterSpacing) tw += `  --text-${s.name}--letter-spacing: ${s.letterSpacing};\n`;
  }
tw += "\n";
for (const tok of t.layout.tokens) if (tok.name.startsWith("container")) tw += `  --container-${tok.name === "container" ? "site" : tok.name.replace("container-", "")}: ${tok.value};\n`;
tw += "}\n";
writeFileSync(join(here, "tailwind.css"), tw);

// 3. TypeScript: for places CSS can't reach (OG images, emails, React Native, charts).
const obj = (arr) => Object.fromEntries(arr.map((x) => [x.name, x.value]));
const ts =
  head.replace("/*", "//").replace(" */", "") +
  `export const themes = ${JSON.stringify(t.color.themes.map((x) => x.id))} as const;\n` +
  `export type Theme = (typeof themes)[number];\n\n` +
  `/** Colour per theme. Raw palette entries are the same in every theme. */\n` +
  `export const color = ${JSON.stringify(
    Object.fromEntries(
      t.color.tokens.map((c) => [c.name, Object.fromEntries(t.color.themes.map((th) => [th.id, colorValue(c, th.id)]))]),
    ),
    null,
    2,
  )} as const satisfies Record<string, Record<Theme, string>>;\n\n` +
  `export const font = ${JSON.stringify(t.type.families, null, 2)} as const;\n\n` +
  `export const typeStyles = ${JSON.stringify(
    Object.fromEntries(t.type.groups.flatMap((g) => g.styles.map(({ usage, sample, ...s }) => [s.name, { family: s.family ?? g.family, ...s }]))),
    null,
    2,
  )} as const;\n\n` +
  families.map((f) => `export const ${f} = ${JSON.stringify(obj(t[f].tokens), null, 2)} as const;\n`).join("\n");
writeFileSync(join(here, "tokens.ts"), ts);
console.log("Wrote tokens.css, tailwind.css, tokens.ts");
