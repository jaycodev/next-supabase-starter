# 06 — Deploy

## Vercel

1. Push to GitHub.
2. Import the repo on Vercel.
3. Framework preset: **Next.js**. Build command: `pnpm build`. Install command: `pnpm install`.
4. Add env vars (same names as `.env.example`) under Project Settings → Environment Variables. Mark them for Production + Preview.
5. Deploy.

## Supabase production

- Use a separate Supabase project for production. Never share the dev DB.
- Link locally: `pnpm exec supabase link --project-ref <prod-ref>` then `pnpm db:push` to apply migrations to prod.
- Promotions: branch deploys can point at a Supabase preview branch (`supabase branches`); see Supabase docs.

## Post-deploy checklist

- `https://yourdomain/account` redirects to login.
- `revalidateTag` works: edit a row, refresh the site, see the update.
- Lighthouse passes on the site.
- Security headers from `next.config.ts` show in network panel.
