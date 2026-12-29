# 00 — Overview

A reusable base for projects that need:

- a **public site** rendered statically, with ISR;
- **sign-in** with email and password;
- **Supabase** as the database and auth provider (optional, see [07](./07-supabase-optional.md)).

There is no admin panel: `/account` is a minimal protected page to replace with your own.

## Layers

| Layer | Where | Purpose |
|---|---|---|
| Routes | `app/(site)`, `app/(app)` | Public site and signed-in area |
| Features | `features/{site,auth}/` | UI and actions, grouped by domain |
| Shared UI | `components/ui/` | shadcn/ui primitives; add more with `pnpm exec shadcn add <name>` |
| Data | `lib/supabase/` | Server, browser and public clients + cached queries |
| Config | `config/` | Environment access |
| DB | `supabase/migrations/` | Versioned SQL, single source of truth |
