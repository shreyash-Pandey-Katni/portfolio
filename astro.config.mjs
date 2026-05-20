import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://work.shreyash.co.in',
  outDir: './dist',
  publicDir: './public',
  integrations: [sitemap()],
});
