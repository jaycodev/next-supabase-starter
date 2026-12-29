# 03 — Add a resource

Example: `testimonials` shown on the site and edited by signed-in users.

## 1. Create the migration

```bash
pnpm db:migration add_testimonials
```

Edit the generated file:

```sql
create table public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  author      text not null,
  quote       text not null,
  avatar_url  text,
  is_active   boolean default true,
  sort_order  int default 0,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

create trigger trg_set_updated_at before update on public.testimonials
  for each row execute function public.set_updated_at();

alter table public.testimonials enable row level security;
create policy "public_read" on public.testimonials for select using (true);
create policy "auth_all" on public.testimonials for all to authenticated
  using (true) with check (true);
```

Apply + regen types:

```bash
pnpm db:push        # or db:reset locally
pnpm db:types
```

> `auth_all` lets any signed-in user write. Tighten it if your users shouldn't share data.

## 2. Cache tag

`lib/cache-tags.ts`:

```ts
export const cacheTags = {
  testimonials: 'testimonials',
} as const
```

## 3. Read

Add `getTestimonials` to `lib/supabase/server-queries.ts`, following the example there, with `tags: [cacheTags.testimonials]`. Call it from `app/(site)/page.tsx`.

## 4. Write

```ts
'use server'

export async function createTestimonial(input: unknown) {
  const values = testimonialSchema.parse(input)
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  if (!data.user) throw new Error('Unauthorized')

  const { error } = await supabase.from('testimonials').insert(values)
  if (error) throw error
  revalidateSiteCache([cacheTags.testimonials])
}
```

Always check the user inside the action: `proxy.ts` protects pages, not actions.
