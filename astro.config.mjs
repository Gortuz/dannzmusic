// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: confirmar cuando se compre el dominio
  site: 'https://dannzmusic.com',
  vite: {
    plugins: [tailwindcss()]
  }
});