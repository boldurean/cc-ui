import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'cc-ui',
    compatibilityDate: '2026-12-10',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
    },
    domains: ['cc-ui.dev', 'ui.boldurean.com'],
  },
});
