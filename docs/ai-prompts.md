# AI prompts

Copy, replace the angle-bracket placeholders and paste.

## Add a resource

> Add a resource called `<resource_plural>` with fields `<field: type, ...>`, following `docs/03-add-resource.md` and `AGENTS.md`: migration with RLS, cache tag, cached read, and a Server Action that checks the user. Remind me to run `pnpm db:push` and `pnpm db:types`.

## Add a site section

> Create `features/site/sections/<name>.tsx`, which takes data from `get<Resource>()` and renders <layout>. Add it to `app/(site)/page.tsx`.

## Protect a new area

> Add a protected page at `/<path>` in `app/(app)/`. Update the check and the `matcher` in `proxy.ts`, and verify the user in the page too.
