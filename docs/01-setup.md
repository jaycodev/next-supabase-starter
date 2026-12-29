# 01 — Setup

## Prerequisites

- Node 24+
- pnpm (the version is pinned in `package.json`)
- Docker (only if you want to run Supabase locally)

## 1. Install deps

```bash
pnpm install
```

## 2. Env vars

```bash
cp .env.example .env.local
```

Fill in:

| Var | Where to find |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase dashboard → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | same panel, `anon` key |

## 3. Supabase: choose local or remote

> **Optional.** Skip this entire step to develop without a database — leave the
> two `NEXT_PUBLIC_SUPABASE_*` vars blank and `pnpm dev` still runs (no auth,
> no DB). Steps 3–5 only apply once you turn Supabase on. See
> [07 — Supabase (optional)](./07-supabase-optional.md).

### Option A — Local (recommended for dev)

```bash
pnpm db:start      # docker stack on :54321 (api), :54322 (db), :54323 (studio)
pnpm db:reset      # applies migrations + seed.sql
```

Point `.env.local` at the local stack (URL + anon key printed by `pnpm db:status`).

### Option B — Remote (Supabase Cloud)

```bash
pnpm exec supabase link --project-ref <your-ref>
pnpm db:push       # applies supabase/migrations/* to the linked project
# Optional one-time seed:  psql "$DB_URL" -f supabase/seed.sql
```

## 4. Regenerate types

```bash
pnpm db:types
```

This rewrites `lib/supabase/database.types.ts` from the linked database. **Run after every migration.**

## 5. Create a user

Supabase Studio → Authentication → Users → Add user (email + password). The starter ships with email signup disabled (`supabase/config.toml`), so the only way to create users is the dashboard or CLI.

## 6. Run

```bash
pnpm dev
```

- `http://localhost:3000` — site
- `http://localhost:3000/account` — `proxy.ts` redirects you to `/login` until authenticated.
