# hannamd.pl

Portfolio site for Hanna Mikulska-Delgaldo, built with [Astro](https://astro.build) and Tailwind CSS. Static output, deployed on Vercel.

## Getting started

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # type-check + static build to apps/web/dist
```

## Editing content

All page copy lives in two files, one per language:

- `apps/web/src/content/site/pl.json` → `/`
- `apps/web/src/content/site/en.json` → `/en/`

The shape is validated at build time by `apps/web/src/content.config.ts`, so a missing field or a typo in a key fails the build instead of shipping a blank section.

Images go in `apps/web/src/assets/` and are referenced from the JSON with a relative path (e.g. `"../../assets/footwear/01-fuzzy-slippers.png"`). Astro resizes and converts them to WebP at build time.

- **Hero photo:** add `"image"` and `"imageAlt"` to the `hero` object.
- **Social share image:** add `"ogImage"` to the `meta` object.

## Layout

```
apps/web/
  src/content/site/   page copy (pl.json, en.json)
  src/components/     one .astro file per section
  src/layouts/        <head>, SEO and the scroll-reveal script
  src/styles/         Tailwind theme, fonts
.claude/skills/       Impeccable (design audit/polish) and ui-sdk (Vercel) agent skills
```
