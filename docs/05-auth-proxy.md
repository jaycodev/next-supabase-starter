# 05 — Auth & `proxy.ts`

Next.js 16 renamed `middleware.ts` to `proxy.ts`. **Do not create `middleware.ts`.**

## What `proxy.ts` does

- Refreshes the Supabase session.
- `/account/*` without a user → `/login?redirect=<path>`.
- `/login` with a user → `/account`.

To protect another area, add its path to the check **and** to `matcher`.

## Sign in and out

- `features/auth/components/login-form.tsx` signs in and goes to `redirect`, only if it is a path of this site; otherwise to `/account`.
- `features/auth/actions/sign-out.ts` signs out and goes to `/login`.

## Roles

RLS decides who can read or write. For roles, add a `profiles` table with a `role` column in a migration, check it in the policies, and then in `proxy.ts` or the page.
