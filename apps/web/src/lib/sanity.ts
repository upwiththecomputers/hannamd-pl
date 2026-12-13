export { sanityClient as sanity } from "sanity:client";

/** An image asset resolved to its CDN URL and intrinsic size. */
const IMAGE = `{
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "alt": alt[$locale]
}`;

/** Every section of the home page for one locale, in a single request. */
export const SITE_QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    siteName,
    "title": seo[$locale].title,
    "description": seo[$locale].description,
    "ogImage": ogImage${IMAGE}
  },
  "hero": *[_type == "heroSection"][0]{
    "heading": heading[$locale],
    "subheading": subheading[$locale],
    "cta": cta[$locale],
    "image": image${IMAGE}
  },
  "about": *[_type == "aboutSection"][0]{
    "title": title[$locale],
    "pullQuote": pullQuote[$locale],
    "paragraph1": paragraph1[$locale],
    "paragraph2": paragraph2[$locale]
  },
  "work": *[_type == "workSection"][0]{
    "title": title[$locale],
    "subtitle": subtitle[$locale],
    "items": items[]{ "heading": heading[$locale], "description": description[$locale] },
    "images": images[]${IMAGE}
  },
  "skills": *[_type == "skillsSection"][0]{
    "title": title[$locale],
    "subtitle": subtitle[$locale],
    "items": items[]{ "title": title[$locale], "description": description[$locale] }
  },
  "process": *[_type == "processSection"][0]{
    "title": title[$locale],
    "subtitle": subtitle[$locale],
    "items": items[]{ "title": title[$locale], "description": description[$locale] }
  },
  "contact": *[_type == "contactSection"][0]{
    "title": title[$locale],
    "subtitle": subtitle[$locale],
    email,
    linkedinUrl
  }
}`;

type Maybe<T> = T | null | undefined;
export type SanityImage = { src: string; width: number; height: number; alt?: Maybe<string> };
type Titled = { title: Maybe<string>; description: Maybe<string> };

export type SanitySite = {
  settings: Maybe<{ siteName: Maybe<string>; title: Maybe<string>; description: Maybe<string>; ogImage: Maybe<SanityImage> }>;
  hero: Maybe<{ heading: Maybe<string>; subheading: Maybe<string>; cta: Maybe<string>; image: Maybe<SanityImage> }>;
  about: Maybe<{ title: Maybe<string>; pullQuote: Maybe<string>; paragraph1: Maybe<string>; paragraph2: Maybe<string> }>;
  work: Maybe<{ title: Maybe<string>; subtitle: Maybe<string>; items: Maybe<{ heading: Maybe<string>; description: Maybe<string> }[]>; images: Maybe<SanityImage[]> }>;
  skills: Maybe<{ title: Maybe<string>; subtitle: Maybe<string>; items: Maybe<Titled[]> }>;
  process: Maybe<{ title: Maybe<string>; subtitle: Maybe<string>; items: Maybe<Titled[]> }>;
  contact: Maybe<{ title: Maybe<string>; subtitle: Maybe<string>; email: Maybe<string>; linkedinUrl: Maybe<string> }>;
};
