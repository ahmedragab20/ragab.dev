# Agent notes — ragab.dev

## Repo map

- `apps/web` — Astro site (Cloudflare): the home page and blog, plus the React terminal at `/terminal`
- `apps/api` — Hono worker
- `apps/business` — business.ragab.dev, one static Astro page for founders
- `packages/ui` — design system + Storybook
- `packages/themes` — palettes / CSS tokens
- `packages/content-schema` — Zod content types
- `docs/` — architecture + design system
- `prototypes/` — archived HTML (do not ship)

## Commands

```bash
pnpm install
pnpm dev:web | dev:api | storybook
pnpm lint | fmt | check
pnpm --filter @ragab/web build
```

## Conventions

- The home page and blog are the primary UX: static Astro, no React in the browser
- The home page is a keyboard: each coloured letter shows its `ScreenPanel`, and has to work as a plain link without the
  script too
- The terminal lives at `/terminal` (classic shell, one screen)
- Struck-through words on the home page are `<Slip>`; every sentence must still read right with them taken out
- The founders' link stays hidden until `founders` is set in `apps/web/src/data/site.ts`
- Content lives in `apps/web/src/content/{blog,announcements}` as MD/MDX
- New visual UI goes through `@ragab/ui` + a Storybook story
- Colours only via `@ragab/themes` tokens — no hard-coded palette hex in components. The terminal uses the palettes, the
  page uses `page.css`
- **No CSS gradients** (linear/radial/conic/repeating) — flat fills only
- **No border-radius** on chrome (1px borders in the terminal, square everywhere). The home page's keyboard is a picture
  of a real one, so its keys and the logos on its screen keep their round corners
- oxlint + oxfmt only (no eslint/prettier)
- `apps/business` is a separate product with its own look, so the `@ragab/ui`, `@ragab/themes` and border-radius rules
  don't apply there. The gradient rule does
