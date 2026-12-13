# hannamd.pl

Portfolio site for Hanna Delgaldo. **Astro** (static) + **React** islands + **Sanity** CMS, deployed on Vercel.

```
apps/web     Astro site (Tailwind v4, @astrojs/react, @sanity/astro, @ui-sdk/react)
apps/studio  Sanity Studio: where the content is edited
```

## Getting started

```bash
bun install
bun run dev      # site on http://localhost:4321, Studio on http://localhost:3333
bun run build
```

## Editing content

Edit everything in **Sanity Studio** (`apps/studio`, or the deployed Studio from `bun run --cwd apps/studio deploy`). Each text field has a Polish and an English value; `/` shows Polish, `/en/` English.

The site fetches Sanity **once per build** (`apps/web/src/content.config.ts`), so a published change appears after the next deploy. To make publishing redeploy automatically:

1. Vercel → Project → Settings → Git → **Deploy Hooks**: create a hook for `main`, copy the URL.
2. sanity.io/manage → project → API → **Webhooks**: add that URL, trigger on create/update/delete.

`apps/web/src/content/site/{pl,en}.json` holds interface strings that aren't in Sanity (skip link, carousel button labels) and a fallback copy of the content. Any field left empty in Sanity uses the fallback. If Sanity can't be reached, Vercel and CI builds fail instead of shipping stale copy; local builds warn and use the fallback.

## UI components

Interactive parts use [ui-sdk](https://ui-sdk.dev) (`@ui-sdk/react`): the footwear **Carousel** (a React island hydrated when it scrolls into view) and **Separator**. Agent skills for ui-sdk and [Impeccable](https://impeccable.style) live in `.claude/skills/`.
