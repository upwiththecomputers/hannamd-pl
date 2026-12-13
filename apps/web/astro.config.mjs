// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sanity from "@sanity/astro";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://hannamd.pl",
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    // Studio stays a standalone app (apps/studio); this only provides `sanity:client`.
    sanity({
      projectId: process.env.PUBLIC_SANITY_PROJECT_ID ?? "s1yhlmxl",
      dataset: process.env.PUBLIC_SANITY_DATASET ?? "production",
      apiVersion: "2026-03-01",
      useCdn: false, // static build: always read the latest published content
      perspective: "published",
      injectTypes: true,
    }),
    react(),
  ],
  i18n: {
    locales: ["pl", "en"],
    defaultLocale: "pl",
    routing: { prefixDefaultLocale: false },
  },
  image: {
    // Sanity CDN images are optimised at build like local ones.
    domains: ["cdn.sanity.io"],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
