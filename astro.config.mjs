// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { DEFAULT_LOCALE, LOCALES } from './src/i18n/config.ts';
import { satteri } from '@astrojs/markdown-satteri';
import {
  compactSourceLinks,
  externalLinksNewTab,
  sourcesHeading,
} from './src/utils/sources-heading.ts';

// Deployed on Cloudflare Pages at the custom domain, served from the root.
// `site` drives absolute URLs (canonical tags, sitemap, social-share images),
// so it must match the public domain. The Cloudflare *.pages.dev address still
// works as a fallback; the domain is configured under the Pages project's
// Custom domains. No `base` is needed because the site is served from the root.
export default defineConfig({
  site: 'https://tujcybershield.com',
  // Locale routing: the default language is served unprefixed at the root, the
  // rest under /<code>/. The pages themselves live in src/pages/[...lang]/ and
  // emit one route per locale; this block is what makes Astro's own i18n
  // helpers and the sitemap agree with that layout.
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES.map((l) => l.code),
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    processor: satteri({
      // An article's closing "## Sources" / "## References" heading is tagged
      // so it and the list under it are styled as the reference list, where
      // pasted full links show as their site name; links to other sites open
      // in a new tab.
      hastPlugins: [sourcesHeading, compactSourceLinks, externalLinksNewTab],
      // Articles are published exactly as their authors wrote them, so no
      // automatic "smart" quotes, dashes or ellipses (Astro's default).
      features: { smartPunctuation: false },
    }),
  },
  vite: {
    build: {
      // three.js (the About page's 3D crest, src/scripts/crest-scene.ts) is a
      // ~510 KB chunk, ~130 KB gzipped. It's lazy-loaded on the About page
      // only, so the default 500 KB warning is expected noise.
      chunkSizeWarningLimit: 600,
    },
  },
  integrations: [
    sitemap({
      // Emits <xhtml:link rel="alternate" hreflang="..."> per URL, so search
      // engines see the translations as one page rather than duplicates.
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((l) => [l.code, l.bcp47])),
      },
    }),
  ],
});
