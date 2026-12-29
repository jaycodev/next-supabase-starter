# 04 — Site & ISR

## Render mode

When the page reads from Supabase, set this in `app/(site)/page.tsx`:

```ts
export const dynamic = 'force-static'
```

The page is generated once at build time and served from the edge cache until a tag invalidation forces a regeneration on the next request.

## Cached queries

`lib/supabase/server-queries.ts` wraps every site read with `unstable_cache`:

```ts
export const getHero = unstable_cache(
  async () => { /* ...select... */ },
  ['hero'],
  { tags: [cacheTags.hero], revalidate: 60 * 60 }
)
```

Key parts:

- **Cache key** (`['hero']`): identifies the entry within Next's data cache.
- **Tags**: how we invalidate from elsewhere. Always pull from `cacheTags`.
- **`revalidate`**: a fallback in seconds — even without an explicit invalidation, the entry is rebuilt every hour.

## Invalidation

`revalidateSiteCache(tags?)` in `lib/revalidate.ts` drops the entries with those tags, or all of them, and refreshes the site layout. Call it from a Server Action or Route Handler after writing.

## Adding a new site read

1. Define a tag in `lib/cache-tags.ts`.
2. Add a `getXxx` in `server-queries.ts` using that tag.
3. Call it from `app/(site)/page.tsx` (use `Promise.all` so reads parallelize).
4. In the action that changes this data, pass the tag to `revalidateSiteCache`.

## Performance tips

- Keep `Promise.all` in `page.tsx` — never `await` reads sequentially.
- Don't pull large blob fields you won't render (`.select('id, title, image_url')` is fine).
- If a read needs auth, it doesn't belong here — it goes in a protected route.
