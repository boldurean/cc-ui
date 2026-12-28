/// <reference types="vitest/config" />

import { existsSync, readFileSync } from 'node:fs';
import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { defineConfig } from 'vite';
import { fileGroups, pageExamples } from './scripts/page-examples.js';

const root = import.meta.dirname;

const certificate = { cert: '.certificates/cert.pem', key: '.certificates/key.pem' };
const localHttps = () =>
  Object.values(certificate).every((file) => existsSync(`${root}/${file}`))
    ? {
        cert: readFileSync(`${root}/${certificate.cert}`),
        key: readFileSync(`${root}/${certificate.key}`),
      }
    : undefined;

export default defineConfig(({ isPreview }) => ({
  server: {
    port: 3000,
    https: isPreview ? undefined : localHttps(),
  },
  plugins: [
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
}));
