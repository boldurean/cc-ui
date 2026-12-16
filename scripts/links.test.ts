import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const folder = new URL('../content/docs/', import.meta.url);
const files = readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) =>
  file.endsWith('.mdx')
);
const pages = new Set(files.map((file) => file.replace(/(\/?index)?\.mdx$/, '')));

// Markdown links and href props that point to a page of the docs, without their anchor.
const linksIn = (text: string) =>
  [...text.matchAll(/(?:\]\(|href=")\/docs\/([^)"#?]*)/g)].map(([, page = '']) =>
    page.replace(/\/$/, '')
  );

describe.each(files)('%s', (file) => {
  it('links only to pages that exist', () => {
    const text = readFileSync(new URL(file, folder), 'utf8');
    expect(linksIn(text).filter((page) => !pages.has(page))).toEqual([]);
  });
});
