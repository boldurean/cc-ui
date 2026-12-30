import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { choicePictures } from '@/components/docs/kit/choice-pictures';
import { stills } from '@/components/docs/kit/pattern-list';
import { controls, isControl, patterns, patternsWith } from '@/components/docs/kit/patterns';
import { slugOf } from '@/lib/shared';

const docs = new URL('../content/docs/', import.meta.url);
const textOf = (slug: string) => readFileSync(new URL(`${slug}.mdx`, docs), 'utf8');
const hasPage = (slug: string) => existsSync(new URL(`${slug}.mdx`, docs));
const found = (text: string, look: RegExp) => [...text.matchAll(look)].map(([, one = '']) => one);

describe.each(patterns)('the pattern $name', ({ slug, parts }) => {
  it('has a page with cases, rules and what is yours', () => {
    const text = textOf(slug);
    expect(found(text, /<Case when="([^"]+)"/g).length).toBeGreaterThan(2);
    expect(text).toContain('## Rules');
    expect(text).toContain('## Yours to change');
    expect(text).toContain(`<PartsAtWork pattern="${slug}" />`);
  });

  it('has a drawing for the overview', () => {
    expect(stills[slug]).toBeDefined();
  });

  it('names parts that have a page, and takes no other part in its cases', () => {
    expect(parts.map(slugOf).filter((part) => !hasPage(part))).toEqual([]);
    const taken = found(textOf(slug), /uses=\{\[([^\]]+)\]\}/g).flatMap((list) =>
      found(list, /'([^']+)'/g)
    );
    expect(taken.filter((part) => !parts.includes(part))).toEqual([]);
  });
});

it('puts every pattern in the menu, after the overview', () => {
  const { pages } = JSON.parse(readFileSync(new URL('meta.json', docs), 'utf8'));
  const start = pages.indexOf('---Patterns---') + 1;
  expect(pages.slice(start, start + patterns.length + 1)).toEqual([
    'patterns',
    ...patterns.map(({ slug }) => slug),
  ]);
});

it('tells a part the patterns it works in', () => {
  expect(patternsWith('toast').map(({ name }) => name)).toEqual(['Deleting', 'Messages']);
  expect(patternsWith('kbd')).toEqual([]);
});

it('leads every control to the page about controls', () => {
  expect(controls.map(slugOf).filter((control) => !hasPage(control))).toEqual([]);
  expect(isControl('input')).toBe(true);
  expect(isControl('dialog')).toBe(false);
});

it('gives one rule one home', () => {
  const pages = readdirSync(docs).filter((file) => file.endsWith('.mdx'));
  const rules = pages.flatMap((file) => {
    const text = textOf(file.replace('.mdx', '')).replace(/^```[\s\S]*?^```/gm, '');
    return found(text, /^\*\*(.+?[.?!])\*\*/gm).map((rule) => ({ file, rule }));
  });
  const twice = rules
    .filter(({ rule }, index) => rules.findIndex((other) => other.rule === rule) !== index)
    .map(({ file, rule }) => `${file}: ${rule}`);
  expect(rules.length).toBeGreaterThan(500);
  expect(twice).toEqual([]);
});

it('has a picture for every small choice, and no picture too many', () => {
  const pages = readdirSync(docs).filter((file) => file.endsWith('.mdx'));
  const named = pages.flatMap((file) =>
    found(textOf(file.replace('.mdx', '')), /<Choice component="([^"]+)"/g)
  );
  expect([...new Set(named.map(slugOf))].toSorted()).toEqual(
    Object.keys(choicePictures).toSorted()
  );
});
