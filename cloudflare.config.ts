import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'cc-ui',
    compatibilityDate: '2026-12-10',
    // Fumadocs renders markdown for agents with node:async_hooks.
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
    },
    // cc-ui.dev is the site. ui.boldurean.com is where it started: pages there redirect to cc-ui.dev.
    domains: ['cc-ui.dev', 'ui.boldurean.com'],
  },
});
