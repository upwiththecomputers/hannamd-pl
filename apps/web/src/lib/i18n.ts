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
