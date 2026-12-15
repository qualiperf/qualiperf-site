import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

export default defineConfig({
  site: process.env.SITE_URL || 'https://qualiperf.github.io',
  base: process.env.BASE_PATH ?? '/qualiperf-site',
  output: 'static',
  trailingSlash: 'always',
  integrations: [vue()],
  devToolbar: { enabled: false },
});
