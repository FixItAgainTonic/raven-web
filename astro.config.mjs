import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { SITE } from './src/config.ts';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  // Vercel hosts the site: the pages are static; /download and the update feed are functions, so they can count.
  // Web Analytics: no cookies, served from this domain (/_vercel/insights).
  adapter: vercel({ webAnalytics: { enabled: true } }),
  integrations: [sitemap({ lastmod: new Date() })],
});
