// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The production domain is not confirmed. Canonical URLs and the sitemap
// are generated only when SITE_URL is provided.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'always',
  // Campaign pages are noindex, so they stay out of the sitemap.
  integrations: site ? [sitemap({ filter: (page) => !page.includes('/launch/') })] : [],
});
