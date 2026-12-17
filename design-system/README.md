# Coddify design system

One source for Coddify's look: the marketing site, quotes and proposals, the "How we work" deck,
and the starter for every client build.

Browsable version (colours, type, components, slide layouts): https://claude.ai/artifact/Ve4ewCm8ehiQ6SRh8H5Z8W

| File | What it is | Edit? |
| --- | --- | --- |
| `tokens.json` | **The source.** Colours (light and "ink" themes), type styles, spacing, radii, shadows, layout. | Yes |
| `build.mjs` | Generates the three files below from `tokens.json`. Run `npm run tokens`. | Rarely |
| `tokens.css` | Plain CSS variables + `.type-*` classes. Works in any HTML page, no build step. | No (generated) |
| `tailwind.css` | Tailwind v4 preset: imports `tokens.css` and maps it into Tailwind's theme. | No (generated) |
| `tokens.ts` | The same values as a typed object, for OG images, emails, charts, React Native. | No (generated) |
| `components.css` | Ready-made classes (`cd-btn`, `cd-tier`, `cd-table`, `cd-slide` ...) for HTML quotes and pages. | Yes |
| `tokens.test.ts` | Fails if a promised text/background pair drops below WCAG contrast, or a generated file is stale. | Yes |

## Why it is built this way

- **Tokens before components.** A design system is mostly decisions ("our violet is #7442db",
  "cards have 16px corners"). Writing those down once as data, then generating CSS, Tailwind and
  TypeScript from it, means a colour change is one edit instead of a hunt through every project.
- **Semantic names on top of the palette.** `brand-violet-600` says what a colour *is*;
  `action`, `fg-muted`, `surface` say what it is *for*. Components use the semantic names, so a
  dark band can swap every value underneath without touching the component.
- **CSS custom properties for themes.** Custom properties inherit down the DOM like `color` does,
  so putting `data-theme="ink"` (or `class="theme-ink"`) on one `<section>` redefines `--bg`,
  `--fg`, `--accent` ... for everything inside it, at runtime, with no extra classes. That is how a
  quote's dark header and a light body share one set of components.
- **Tailwind v4 reads CSS, not JS.** v4 moved configuration into CSS `@theme` blocks, so a
  "preset" is now just a CSS file you `@import`. Colours go in `@theme inline` (as `var()`
  references, so the theme switch above still works); fixed values (fonts, radii, shadows, text
  sizes) go in a plain `@theme` block.

## Use it in a new client build (Next.js + Tailwind v4)

1. Copy the `design-system/` folder into the project root.
2. In `src/app/globals.css`:

   ```css
   @import "tailwindcss";
   @import "../../design-system/tailwind.css";
   ```

3. Load DM Sans with `next/font/google` as `--font-body`, then override the font once:

   ```css
   @theme inline { --font-sans: var(--font-body), Arial, sans-serif; --font-heading: var(--font-body), Arial, sans-serif; }
   ```

4. Re-brand for the client: change the values in `tokens.json` (keep the names) and run
   `node design-system/build.mjs`. Run the tests to re-check contrast.

Classes you get: `bg-bg`, `bg-surface`, `bg-tint`, `text-fg`, `text-fg-muted`, `text-accent`,
`bg-action hover:bg-action-hover text-on-action`, `border-line`, `rounded-2xl`, `shadow-action`,
`text-h2`, `text-eyebrow`, `max-w-doc`, plus every `brand-*` palette colour. Wrap a dark band in
`class="theme-ink"`.

## Use it in a plain HTML quote or proposal

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<body class="cd">
  <header data-theme="ink"> ... <a class="cd-btn cd-btn--primary">Accept quote</a></header>
</body>
```

In a claude.ai artifact (one file), paste both files into a `<style>` tag.
