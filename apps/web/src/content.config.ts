import { readFile } from "node:fs/promises";
import { defineCollection } from "astro:content";
import type { Loader } from "astro/loaders";
import { z } from "astro/zod";
import { sanity, SITE_QUERY, type SanityImage, type SanitySite } from "./lib/sanity";

const LOCALES = ["pl", "en"] as const;
const LOCAL_DIR = new URL("./content/site/", import.meta.url);

/**
 * Page content comes from Sanity (edited in apps/studio) and is fetched once
 * per build. src/content/site/<locale>.json supplies interface strings that
 * aren't in Sanity (skip link, labels) and acts as the fallback for any field
 * Sanity leaves empty.
 *
 * If Sanity can't be reached, CI and Vercel builds fail rather than ship stale
 * copy; a local build warns and uses the JSON files alone.
 */
function sanityLoader(): Loader {
  return {
    name: "sanity-site",
    load: async ({ store, parseData, logger, generateDigest }) => {
      store.clear();
      for (const locale of LOCALES) {
        const filePath = `src/content/site/${locale}.json`;
        const local = JSON.parse(await readFile(new URL(`${locale}.json`, LOCAL_DIR), "utf8"));

        let remote: SanitySite | null = null;
        try {
          remote = await sanity.fetch<SanitySite>(SITE_QUERY, { locale });
        } catch (error) {
          if (process.env.CI || process.env.VERCEL) {
            throw new Error(`Could not fetch content from Sanity: ${(error as Error).message}`);
          }
          logger.warn(`Sanity unreachable (${(error as Error).message}); using ${filePath} only.`);
        }

        const merged = remote ? overlay(local, remote) : local;
        const data = await parseData({ id: locale, data: merged, filePath });
        store.set({ id: locale, data, filePath, digest: generateDigest(merged) });
      }
    },
  };
}

const text = (v: string | null | undefined) => (typeof v === "string" && v.trim() ? v : undefined);
const img = (i: SanityImage | null | undefined) =>
  i?.src && i.width && i.height ? { src: i.src, width: i.width, height: i.height } : undefined;
function list<T, U>(items: T[] | null | undefined, map: (item: T) => U | undefined): U[] | undefined {
  const out = (items ?? []).map(map).filter((x): x is U => x !== undefined);
  return out.length ? out : undefined;
}
const titled = (i: { title?: string | null; description?: string | null }) =>
  text(i.title) && text(i.description) ? { title: i.title!, description: i.description! } : undefined;

/** Sanity wins wherever it has a value; local JSON fills the gaps. */
// oxlint-disable-next-line no-explicit-any -- local JSON is validated by the schema below
function overlay(local: any, r: SanitySite) {
  return {
    ...local,
    meta: {
      ...local.meta,
      siteName: text(r.settings?.siteName) ?? local.meta.siteName,
      title: text(r.settings?.title) ?? local.meta.title,
      description: text(r.settings?.description) ?? local.meta.description,
      ogImage: img(r.settings?.ogImage) ?? local.meta.ogImage,
    },
    hero: {
      heading: text(r.hero?.heading) ?? local.hero.heading,
      subheading: text(r.hero?.subheading) ?? local.hero.subheading,
      cta: text(r.hero?.cta) ?? local.hero.cta,
      image: img(r.hero?.image) ?? local.hero.image,
      imageAlt: text(r.hero?.image?.alt) ?? local.hero.imageAlt,
    },
    about: {
      title: text(r.about?.title) ?? local.about.title,
      pullQuote: text(r.about?.pullQuote) ?? local.about.pullQuote,
      paragraphs:
        list([r.about?.paragraph1, r.about?.paragraph2], (p) => text(p)) ?? local.about.paragraphs,
    },
    work: {
      title: text(r.work?.title) ?? local.work.title,
      subtitle: text(r.work?.subtitle) ?? local.work.subtitle,
      items:
        list(r.work?.items, (i) =>
          text(i.heading) && text(i.description) ? { heading: i.heading!, description: i.description! } : undefined,
        ) ?? local.work.items,
      images:
        list(r.work?.images, (i) => {
          const src = img(i);
          return src ? { src, alt: text(i.alt) ?? "" } : undefined;
        }) ?? local.work.images,
    },
    skills: {
      title: text(r.skills?.title) ?? local.skills.title,
      subtitle: text(r.skills?.subtitle) ?? local.skills.subtitle,
      items: list(r.skills?.items, titled) ?? local.skills.items,
    },
    process: {
      title: text(r.process?.title) ?? local.process.title,
      subtitle: text(r.process?.subtitle) ?? local.process.subtitle,
      items: list(r.process?.items, titled) ?? local.process.items,
    },
    contact: {
      ...local.contact,
      title: text(r.contact?.title) ?? local.contact.title,
      subtitle: text(r.contact?.subtitle) ?? local.contact.subtitle,
      email: text(r.contact?.email) ?? local.contact.email,
      linkedinUrl: text(r.contact?.linkedinUrl) ?? local.contact.linkedinUrl,
    },
  };
}

const titledSchema = z.object({ title: z.string(), description: z.string() });

const site = defineCollection({
  loader: sanityLoader(),
  schema: ({ image }) => {
    /** A local asset path (relative to the JSON file) or a Sanity CDN image. */
    const picture = z.union([
      image(),
      z.object({ src: z.url(), width: z.number(), height: z.number() }),
    ]);
    return z.object({
      meta: z.object({
        siteName: z.string(),
        title: z.string(),
        description: z.string(),
        ogImage: picture.optional(),
      }),
      ui: z.object({
        skipToContent: z.string(),
        languageNav: z.string(),
        switchTo: z.object({ pl: z.string(), en: z.string() }),
        opensNewTab: z.string(),
        carousel: z.object({ label: z.string(), previous: z.string(), next: z.string(), choose: z.string() }),
        role: z.string(),
        contactCta: z.string(),
        cycleLabel: z.string(),
        stage: z.string(),
        /** Material printed on each process stage card, in stage order. */
        materials: z.array(z.string()).length(6),
      }),
      hero: z.object({
        heading: z.string(),
        subheading: z.string(),
        cta: z.string(),
        image: picture.optional(),
        imageAlt: z.string().optional(),
      }),
      about: z.object({
        title: z.string(),
        pullQuote: z.string(),
        paragraphs: z.array(z.string()),
      }),
      work: z.object({
        title: z.string(),
        subtitle: z.string(),
        items: z.array(z.object({ heading: z.string(), description: z.string() })),
        images: z.array(z.object({ src: picture, alt: z.string() })),
      }),
      skills: z.object({ title: z.string(), subtitle: z.string(), items: z.array(titledSchema) }),
      process: z.object({ title: z.string(), subtitle: z.string(), items: z.array(titledSchema) }),
      contact: z.object({
        title: z.string(),
        subtitle: z.string(),
        emailLabel: z.string(),
        email: z.email(),
        linkedinLabel: z.string(),
        linkedinUrl: z.url(),
      }),
    });
  },
});

export const collections = { site };
