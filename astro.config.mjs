import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Marketing site for HotelierOS.
// `site` is used for canonical URLs / sitemap.
export default defineConfig({
  site: 'https://hotelieros.tattvalabs.io',
  integrations: [sitemap()],
});
