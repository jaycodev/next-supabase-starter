<div align="center">
  <a href="">
    <img src="./public/images/assets/readme.jpg" alt="Preview">
  </a>
  <p></p>
</div>

<div align="center">

# Next.js + Supabase Starter

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white&style=flat)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=flat&logo=shadcn/ui&logoColor=white)

</div>

Next.js 16 + Supabase + shadcn/ui starter: a **public site** rendered with ISR, plus email and password **sign-in** with a protected page to build on.

## What you get

- App Router (Next 16), Turbopack, React 19, TypeScript, Tailwind v4.
- Supabase auth: `/login`, an example `/account` page, and `proxy.ts` protecting it (Next 16: no `middleware.ts`).
- Server, browser and public Supabase clients, typed from the database.
- Site reads cached with `unstable_cache` + tags, refreshed with `revalidateSiteCache()`.
- Supabase CLI workflow: versioned migrations in `supabase/migrations/`, `pnpm db:push`, `pnpm db:types`.

## Supabase is optional

The app **boots and builds without a database**. Leave the two `NEXT_PUBLIC_SUPABASE_*` variables blank to work without auth, and fill them in later to turn it on. Details: [docs/07-supabase-optional.md](./docs/07-supabase-optional.md).

## Quickstart

```bash
pnpm install
cp .env.example .env.local      # leave both values blank to run without Supabase

pnpm dev
```

To enable Supabase:

```bash
cp supabase/config.example.toml supabase/config.toml   # gitignored; set your project_id

# Local stack
pnpm db:start                   # needs Docker
pnpm db:reset                   # applies migrations + seed.sql

# Or a remote project
pnpm exec supabase link --project-ref <ref>
pnpm db:push
pnpm db:types
```

Visit:

- `http://localhost:3000` — site
- `http://localhost:3000/account` — with Supabase on, redirects to `/login` until you sign in

## Scripts

| Script | What |
|--------|------|
| `pnpm dev` / `build` / `start` | Next.js |
| `pnpm lint` / `lint:fix` / `format` / `format:check` | ESLint + Oxfmt |
| `pnpm typecheck` | Type checking |
| `pnpm db:*` | Supabase CLI |

## Docs

1. [00 — Overview](./docs/00-overview.md)
2. [01 — Setup](./docs/01-setup.md)
3. [02 — Architecture](./docs/02-architecture.md)
4. [03 — Add a resource](./docs/03-add-resource.md)
5. [04 — Site & ISR](./docs/04-site-isr.md)
6. [05 — Auth & proxy.ts](./docs/05-auth-proxy.md)
7. [06 — Deploy](./docs/06-deploy.md)
8. [07 — Supabase (optional)](./docs/07-supabase-optional.md)
9. [AI prompts](./docs/ai-prompts.md)

Project conventions: [AGENTS.md](./AGENTS.md).
