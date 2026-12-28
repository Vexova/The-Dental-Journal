import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// If the site moves to its own domain, change `site` and set `base` to '/'.
export default defineConfig({
  site: 'https://vexova.github.io',
  base: '/The-Dental-Journal',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
