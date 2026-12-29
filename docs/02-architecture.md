# 02 — Architecture

## Folder map

```
app/
  (site)/               # public site
  (app)/                # signed-in area; force-dynamic, shadcn/ui theme
    login/
    account/            # protected example page
features/
  auth/                 # login form and sign-out action
  site/                 # site components
components/             # shared UI
lib/
  supabase/
    server.ts           # Server Components, Server Actions, Route Handlers
    client.ts           # Client Components (memoized)
    public-client.ts    # anonymous site reads
    server-queries.ts   # unstable_cache wrappers
  cache-tags.ts         # one tag per table the site reads
  revalidate.ts         # revalidateSiteCache()
config/index.ts         # environment access
proxy.ts                # protects /account/*
supabase/               # migrations + seed + config
```

## Data flow

- **Read:** page → `getX()` in `server-queries.ts` → `publicClient` → Supabase.
- **Write:** form → Server Action → `lib/supabase/server.ts` (RLS applies) → `revalidateSiteCache([cacheTags.x])`.
