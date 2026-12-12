import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'time-hoppers-kids-history',
    compatibilityDate: '2026-12-11',
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
});
