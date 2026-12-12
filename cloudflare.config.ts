import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '7b02c5eeefbde689db7b13135cfb7f42',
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
