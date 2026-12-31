import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const folder = new URL('../content/docs/', import.meta.url);
const textOf = (file: string) =>
  readFileSync(new URL(file, folder), 'utf8').replace(/^```[\s\S]*?^```/gm, '');
const pageOf = (file: string) => file.replace(/(\/?index)?\.mdx$/, '');

const files = readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) =>
  file.endsWith('.mdx')
);

const addressOf = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');

const headings = new Map(
  files.map((file) => [
    pageOf(file),
    new Set(
      [...textOf(file).matchAll(/^#{2,4} (.+)$/gm)].map(([, heading = '']) => addressOf(heading))
    ),
  ])
);

const linksIn = (file: string) =>
  [...textOf(file).matchAll(/(?:\]\(|href="|href: ')(\/docs(?:\/[^)"'#?]*)?)?(#[^)"']+)?/g)]
    .filter(([, page, heading]) => page !== undefined || heading !== undefined)
    .map(([, page, heading = '']) => ({
      heading: heading.slice(1),
      page: page?.replace(/^\/docs\/?|\/$/g, '') ?? pageOf(file),
    }));

describe.each(files)('%s', (file) => {
  it('links only to pages that exist', () => {
    expect(linksIn(file).filter(({ page }) => !headings.has(page))).toEqual([]);
  });

  it('links only to headings that exist', () => {
    const lost = linksIn(file).filter(
      ({ heading, page }) => heading !== '' && !headings.get(page)?.has(heading)
    );
    expect(lost).toEqual([]);
  });
});
