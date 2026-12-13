import { getEntry } from "astro:content";

export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];

export const localePath = (locale: Locale) => (locale === "pl" ? "/" : "/en/");

export async function getContent(locale: Locale) {
  const entry = await getEntry("site", locale);
  if (!entry) throw new Error(`Missing content: src/content/site/${locale}.json`);
  return entry.data;
}

export const pad = (i: number) => String(i + 1).padStart(2, "0");

type Picture = ImageMetadata | { src: string; width: number; height: number };

/** Props for <Image> from either a local asset or a Sanity CDN image. */
export const pictureProps = (p: Picture) =>
  "format" in p ? { src: p } : { src: p.src, width: p.width, height: p.height };

/** The six materials of the swatch book, one per stage of the cycle. */
export const materials = ["bone", "oxblood", "navy", "sage", "mesh", "kraft"] as const;
export const materialOf = (i: number) => materials[i % materials.length];
export const stageCode = (i: number, total: number) =>
  `${String(i + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
