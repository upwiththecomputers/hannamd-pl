import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * All page copy lives in src/content/site/<locale>.json — one entry per
 * locale. This replaces the Sanity documents (heroSection, aboutSection, …).
 * Images are referenced relative to the JSON file and optimised at build.
 */
const titled = z.object({ title: z.string(), description: z.string() });

const site = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/site" }),
  schema: ({ image }) =>
    z.object({
      meta: z.object({
        siteName: z.string(),
        title: z.string(),
        description: z.string(),
        ogImage: image().optional(),
      }),
      ui: z.object({
        skipToContent: z.string(),
        languageNav: z.string(),
        switchTo: z.object({ pl: z.string(), en: z.string() }),
        opensNewTab: z.string(),
      }),
      hero: z.object({
        heading: z.string(),
        subheading: z.string(),
        cta: z.string(),
        image: image().optional(),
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
        images: z.array(z.object({ src: image(), alt: z.string() })),
      }),
      skills: z.object({
        title: z.string(),
        subtitle: z.string(),
        items: z.array(titled),
      }),
      process: z.object({
        title: z.string(),
        subtitle: z.string(),
        items: z.array(titled),
      }),
      contact: z.object({
        title: z.string(),
        subtitle: z.string(),
        emailLabel: z.string(),
        email: z.email(),
        linkedinLabel: z.string(),
        linkedinUrl: z.url(),
      }),
    }),
});

export const collections = { site };
