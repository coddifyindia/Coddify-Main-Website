<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Coddify project rules

Everything below this line is untouched by `next dev` and applies regardless of which AI tool is
reading this file.

- Architecture & conventions: `docs/CODING-STANDARDS.md`.
- Rules for AI agents — most importantly, **never run `git commit`** in this repo — live in
  `.claude/RULES.md`. That file is git-ignored (local tooling only); if it's missing, the same
  never-commit rule is restated in the tracked root `CLAUDE.md`.
