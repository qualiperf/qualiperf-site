import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

export default defineConfig({
  site: process.env.SITE_URL || 'https://qualiperf.github.io',
  base: process.env.BASE_PATH ?? '/qualiperf-site',
  output: 'static',
  trailingSlash: 'always',
  integrations: [vue()],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "object-src 'none'",
        "frame-src 'none'",
        "form-action 'none'",
        "connect-src 'self'",
        "img-src 'self'",
        "font-src 'self'",
        "media-src 'none'",
        "worker-src 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: [{ resource: "'none'", kind: 'attribute' }] },
      styleDirective: { resources: [{ resource: "'none'", kind: 'attribute' }] },
    },
  },
  devToolbar: { enabled: false },
});
