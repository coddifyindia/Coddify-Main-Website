# Coding standards — Coddify site

These are the conventions this codebase follows. Keep new code consistent with them rather than
introducing a parallel style.

Rules for AI agents working in this repo (commit policy, pre-done checklist) live separately in
`.claude/RULES.md` — that file is git-ignored (local/agent tooling only), while this one is
regular project documentation.

## Language & types

- TypeScript `strict` mode is on (`tsconfig.json`) — do not weaken it.
- No `any`. If a type is genuinely unknown, use `unknown` and narrow it.
- Prefer explicit return types on exported functions; inference is fine for small local helpers.

## Folder structure

```
src/
  app/                  # Routes (App Router). Keep route files thin.
    api/<name>/route.ts # Route Handlers
  components/
    layout/             # Header, Footer — appear once, outside <main> sections
    sections/           # One file per landing-page section (Hero, Pricing, ...)
    forms/               # Interactive form components ("use client")
    ui/                  # Small reusable primitives (Button, Container, SectionHeading)
  content/              # All copy, pricing, FAQ, nav data — see "Content separation" below
  lib/
    validations/        # Zod schemas, shared by client forms and server routes
    db/                  # Server-only Prisma client and queries
    email/                # Server-only email sending
    utils.ts             # Small cross-cutting helpers (e.g. `cn`)
prisma/schema.prisma     # Database schema — source of truth, migrated by hand with the Prisma CLI
docs/                    # This file and other reference docs (project info, not AI-agent rules)
```

## Content separation

Every piece of user-facing copy — pricing, addons, FAQ, services, process steps, site metadata —
lives in `src/content/*.ts` as typed data, not inline in JSX. Components map over that data.

Why: the founders will change prices, wording, and packages far more often than they'll change
layout. A pricing update should mean editing `content/pricing.ts`, not touching a component.

New public page? Add it to `src/content/pages.ts`, which feeds the sitemap and visitor statistics.
New tracker, form field or outside service? Update the Privacy page in `src/content/legal.ts` too.

Small structural strings (button labels tied to one specific CTA, aria-labels) can stay inline.

## Components: Server vs Client

Components are Server Components by default. Add `"use client"` only when the component needs:

- interactivity / event handlers (`onClick`, form state)
- browser-only APIs
- React hooks (`useState`, `useEffect`, etc.)

Currently client components: `Header` (mobile menu state), `ContactForm` (react-hook-form),
`VisitCounter` and `MarkAsTeam` (visitor statistics).
Everything else is a Server Component — keep it that way; don't add `"use client"` speculatively.

## Route Handlers vs Server Actions

This project uses **Route Handlers** (`app/api/*/route.ts`) for form submission, not Server
Actions. Reason: the contact form needs a plain JSON endpoint with explicit status codes
(400 for validation, 500 for a failed save) that a `fetch` call can branch on cleanly. If a future
feature is a simple mutation triggered directly from a Server Component (no client-side fetch
needed), a Server Action is the right choice there instead — don't default to one pattern
everywhere.

## Validation

Zod schemas live in `lib/validations/` and are the single source of truth — imported by both the
client form (via `@hookform/resolvers/zod`) and the route handler (`schema.safeParse`). Never
duplicate validation rules between client and server.

## Data layer

The database is Postgres hosted on Supabase; Prisma is the ORM and migration tool talking to it
— there's no `@supabase/supabase-js` client in this codebase, and no Row Level Security policies
to reason about, because the app never connects to Postgres except through the server-only
Prisma client in `lib/db/prisma.ts` using `DATABASE_URL`/`DIRECT_URL`.

`prisma/schema.prisma` is the source of truth for the schema. Nothing runs migrations
automatically — after changing the schema, run `npx prisma migrate dev --name <change>` by hand
(needs `DATABASE_URL`/`DIRECT_URL` set).

## Environment variables & secrets

- Anything without a `NEXT_PUBLIC_` prefix is server-only and must never be imported from a file
  that a Client Component can pull in.
- Files that touch secrets (`lib/db/prisma.ts`, `lib/db/leads.ts`, `lib/email/resend.ts`) start
  with `import "server-only"` so a bad import fails the build instead of leaking a key to the
  browser bundle.
- `DATABASE_URL` and `DIRECT_URL` are Postgres connection strings with real credentials in them —
  never log them, never expose them to the client.

## Styling

- Tailwind v4, configured via CSS (`src/app/globals.css`), not a `tailwind.config.js`.
- Brand colors, type sizes, radii and shadows come from the Coddify design system in
  `design-system/` (source: `design-system/tokens.json`; `npm run tokens` regenerates
  `tokens.css`, `tailwind.css` and `tokens.ts`). `globals.css` imports `design-system/tailwind.css`.
  Use the tokens (`bg-brand-violet-600`, `text-brand-ink-900`, or the semantic `bg-surface`,
  `text-fg-muted`, `bg-action`, ...) instead of raw Tailwind palette classes (`bg-purple-600`) so the
  brand can be re-themed from one file. Violet is the primary accent; mint is a small secondary
  accent only. Change a value in `tokens.json`, never in the generated files;
  `design-system/tokens.test.ts` fails if they drift or a text colour drops below WCAG contrast.
- Fonts: DM Sans (the brand typeface) for everything. `font-heading` and `font-sans` both map to
  it; keep using `font-heading` on headings so a separate heading face can return later.
- The logo is `components/ui/Logo.tsx` (SVG mark + text wordmark); the favicon and OG image
  in `app/` draw the same mark.
- The site intentionally ships one light theme, no dark mode — a deliberate choice for brand
  consistency, not an oversight. If dark mode is ever wanted, it needs a real design pass, not a
  `prefers-color-scheme` media query bolted onto the existing tokens.
- Use the `cn()` helper (`lib/utils.ts`) for conditional/merged class names instead of manual
  string concatenation.

## Testing

- Vitest + React Testing Library. Test files are colocated next to what they test
  (`Component.tsx` + `Component.test.tsx`).
- Mock external services (the database in `lib/db/leads.ts`, Resend) at the module boundary with
  `vi.mock(...)` — see `app/api/contact/route.test.ts` for the pattern. Never let a test hit a
  real database or send a real email.
- E2E (Playwright) is intentionally out of scope for now — this is a marketing site with one
  interactive flow (the contact form), which unit + component tests already cover.

## Commit message format

This repo currently has no commit history (see `.claude/RULES.md` for why and what that means for
AI agents). Once commits start, use [Conventional Commits](https://www.conventionalcommits.org/)
(`feat:`, `fix:`, `chore:`, `docs:`, `test:`) for consistency.
