# Coddify — coddify.in

Marketing site for Coddify, a website-building agency for Indian small businesses. Next.js (App
Router) + Tailwind v4 + Prisma + Supabase Postgres (leads storage) + Resend (contact-form email).

See [`docs/CODING-STANDARDS.md`](docs/CODING-STANDARDS.md) for the conventions this codebase
follows before making changes.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run lint    # eslint
npm run test    # vitest
npm run format  # prettier --write
```

## Environment variables

Copy `.env.example` to `.env` and fill in the values described below.

```bash
cp .env.example .env
```

The site builds and runs without them, but the contact form's `/api/contact` route will fail at
runtime until both the database and Resend are configured.

### 1. Database (Postgres on Supabase, via Prisma)

Supabase hosts the Postgres database; Prisma is the ORM and migration tool that talks to it —
there's no Supabase client library or Row Level Security policy involved.

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → Database → Connection string** and copy two URLs into `.env`:
   - The **pooled** connection (port 6543, "Transaction" mode) → `DATABASE_URL`. This is what the
     app uses at runtime.
   - The **direct** connection (port 5432) → `DIRECT_URL`. This is only used by the Prisma CLI,
     since migrations need a session the PgBouncer pooler doesn't support.
3. Run `npx prisma migrate dev --name init`. This creates the `leads` table (schema defined in
   [`prisma/schema.prisma`](prisma/schema.prisma)) and generates the migration history. Nothing in
   this repo runs migrations automatically — you run this by hand once per environment.
4. `npm run db:studio` opens Prisma Studio if you want to browse leads without writing SQL.

### 2. Resend (contact-form email)

The contact form emails every enquiry to `coddify.india@gmail.com`, sent *from* an address on the
`coddify.in` domain (Gmail addresses can't be used as a sender via Resend — only as a recipient,
which is what's happening here).

1. Create an account at [resend.com](https://resend.com) and get an API key → `RESEND_API_KEY`.
2. Add `coddify.in` as a domain in Resend and add the DNS records it gives you (SPF/DKIM, typically
   TXT and CNAME records) at your domain registrar. This can take up to a few hours to verify.
3. Once verified, set `CONTACT_FROM_EMAIL` to an address on that domain, e.g.
   `no-reply@coddify.in`.

**Until the domain is verified**, sending will fail — but this is handled gracefully: a lead is
always saved to the database first, and the enquiry emails (one to the Coddify team, one
confirming receipt to whoever submitted the form) are a best-effort second step, sent
independently of each other. A failed send is logged server-side and never shown to the person
submitting the form (see `src/app/api/contact/route.ts`).

## Filling in your business details

A few real details are driven by environment variables — see `.env.example`:

- `NEXT_PUBLIC_WHATSAPP_NUMBER` — your WhatsApp Business number, with country code. Unset hides
  the WhatsApp button entirely (`whatsappLink()` in `src/content/site.ts` returns `null`).
- `NEXT_PUBLIC_PHONE_NUMBER` — a phone number to show on the site, if you want one.
- `NEXT_PUBLIC_INSTAGRAM_URL` / `NEXT_PUBLIC_LINKEDIN_URL` — once those profiles exist.
- `NEXT_PUBLIC_CONTACT_EMAIL` — defaults to `coddify.india@gmail.com` if unset.

## Deployment

Built for [Vercel](https://vercel.com). Connect the repo, add the environment variables above in
the project's dashboard (not committed to git), and deploy. `npm install` runs `prisma generate`
automatically via the `postinstall` script, so no extra build configuration is needed — but the
`leads` table itself won't exist until you've run `npx prisma migrate dev --name init` once
against that environment's database (step 3 above).

## A note for anyone (human or AI) working in this repo

This repo intentionally has no commit history — **do not run `git commit`**. Prepare changes and
suggest a commit message; the founders review and commit everything themselves before deploying.
The fuller version of this (plus a pre-done checklist) lives in `.claude/RULES.md` for AI agents —
that file is git-ignored, so it's local tooling only and won't appear on a fresh clone.
