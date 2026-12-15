/// <reference types="vitest/config" />

import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { defineConfig } from 'vite';
import { fileGroups, pageExamples } from './scripts/page-examples.mjs';

const root = import.meta.dirname;

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    // The site runs on Cloudflare Workers. Pages render on each request, not at build time, so
    // the theme cookie reaches the server and a pinned Light or Dark shows from the first paint.
    // Unit tests run in Node, not in a Worker.
    ...(process.env.VITEST ? [] : [cloudflare()]),
    pageExamples(root),
    fumadocsMdx(),
    tailwindcss(),
    tanstackStart(),
    react({ compiler: true }),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: {
      tslib: 'tslib/tslib.es6.js',
    },
  },
  environments: {
    client: {
      build: { rolldownOptions: { output: { codeSplitting: fileGroups } } },
    },
  },
  test: {
    include: ['registry/**/*.test.ts', 'scripts/**/*.test.ts', 'src/**/*.test.ts'],
    environment: 'node',
  },
});
