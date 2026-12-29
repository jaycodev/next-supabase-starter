# AGENTS.md

Project conventions for AI coding agents working on this starter (and any project derived from it).

## Stack & invariants

- Next.js 16 (App Router, Turbopack). React 19. TypeScript strict. Tailwind v4.
- pnpm only (do not commit `package-lock.json` or `yarn.lock`).
- Supabase via `@supabase/ssr`. Always pick the right client:
  - `lib/supabase/server.ts` — Server Components, Server Actions, Route Handlers.
  - `lib/supabase/client.ts` — Client Components (memoized).
  - `lib/supabase/public-client.ts` — anonymous read-only site queries.
- **Supabase is optional.** `config.supabase.enabled` auto-derives from the two env vars; when absent the app runs with auth bypassed and no DB. Guard any new Supabase caller with `if (config.supabase.enabled)`. Full behaviour in `docs/07-supabase-optional.md`. `database.types.ts` ships a committed empty baseline, so types never break without a linked project.
- **Auth/route protection lives only in `proxy.ts` at the repo root.** Next 16 renamed `middleware.ts` → `proxy.ts`. Do **not** create `middleware.ts`. Do not split into helpers — keep the Supabase client construction inline.
- Path aliases: `@site/*`, `@auth/*`, `@/*`.

## Schema changes

Never edit SQL in the Supabase Studio SQL Editor for tracked tables.

1. `pnpm db:migration <descriptive_name>` → creates `supabase/migrations/<ts>_<name>.sql`.
2. Edit the file. Use the existing helpers: `set_updated_at()` trigger, `reorder_by_sort_order` RPC.
3. `pnpm db:push` (linked project) or `pnpm db:reset` (local) to apply.
4. `pnpm db:types` → regenerates `lib/supabase/database.types.ts`.
5. Commit migration **and** regenerated types together.

## Adding a resource

Full walkthrough in `docs/03-add-resource.md`:

1. Migration: table + `updated_at` trigger + RLS.
2. `pnpm db:types`.
3. Add a cache tag in `lib/cache-tags.ts` and a `getXxx` in `lib/supabase/server-queries.ts` if the public site reads it.
4. Write from a Server Action that checks the user, then call `revalidateSiteCache([cacheTags.xxx])`.

## Don'ts

- Don't import from `@supabase/supabase-js` directly — use the helpers in `lib/supabase/`.
- Don't add `middleware.ts` — see above.
- Don't hand-edit `lib/supabase/database.types.ts`. Regenerate.
- Don't store secrets in DB tables. Use env vars.

## Before finishing

Run `pnpm format:check`, `pnpm lint`, `pnpm typecheck` and `pnpm build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
