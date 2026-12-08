// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Dominio definitivo (comprado dic 2026)
  site: 'https://dannzmusic.com',
  vite: {
    plugins: [tailwindcss()]
  }
});