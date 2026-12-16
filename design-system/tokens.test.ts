import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { color, themes } from "./tokens";

// WCAG 2 relative luminance and contrast ratio.
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

type Name = keyof typeof color;
// [foreground, background, minimum]: every pairing the usage notes promise.
const pairs: [Name, Name, number][] = [
  ["fg", "bg", 4.5], ["fg", "surface", 4.5], ["fg", "tint", 4.5],
  ["fg-muted", "bg", 4.5], ["fg-muted", "surface", 4.5], ["fg-muted", "tint", 4.5],
  ["fg-subtle", "bg", 4.5], ["fg-subtle", "surface", 4.5],
  ["accent", "bg", 4.5], ["accent", "surface", 4.5],
  ["accent-strong", "tint", 4.5],
  ["on-action", "action", 4.5], ["on-action", "action-hover", 4.5],
  ["mint", "bg", 4.5], ["mint", "surface", 4.5], ["mint", "mint-soft", 4.5],
  ["focus", "bg", 3], ["focus", "surface", 3],
  ["line-strong", "bg", 3], ["line-strong", "surface", 3],
];

describe("Coddify tokens", () => {
  for (const theme of themes) {
    for (const [fg, bg, min] of pairs) {
      it(`${fg} on ${bg} meets ${min}:1 in ${theme}`, () => {
        expect(contrast(color[fg][theme], color[bg][theme])).toBeGreaterThanOrEqual(min);
      });
    }
  }

  it("generated files are up to date with tokens.json", () => {
    const files = ["tokens.css", "tailwind.css", "tokens.ts"];
    const before = files.map((f) => readFileSync(join(__dirname, f), "utf8"));
    execFileSync("node", [join(__dirname, "build.mjs")]);
    const after = files.map((f) => readFileSync(join(__dirname, f), "utf8"));
    expect(after).toEqual(before);
  });
});
