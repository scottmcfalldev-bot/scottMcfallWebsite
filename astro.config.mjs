// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://scottmcfall.com',
  base: '/',
  output: 'static',

  // Old address from a previous version of the site; Google still requests it.
  redirects: {
    '/home': '/'
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});