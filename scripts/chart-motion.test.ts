import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const folder = new URL('../registry/default/examples/', import.meta.url);
const textOf = (file: string) => readFileSync(new URL(file, folder), 'utf8');
const charts = readdirSync(folder)
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => ({ file, text: textOf(file) }))
  .filter(({ text }) => text.includes("from '@tanstack/charts"));

const isMoving = ({ text }: { text: string }) => /svgAnimation|charts\/motion'/.test(text);

// People find out from the guide where a chart moves and what to press. So each moving chart stands
// on a page the list names, and a new one is not forgotten.
it('names the page of every moving chart in the guide', () => {
  const guide = readFileSync('content/docs/charts.mdx', 'utf8');
  const list = guide.slice(guide.indexOf('### See it move'), guide.indexOf('## Behavior'));
  const pages = [...list.matchAll(/\]\((?:\/docs\/([\w/-]+))?#[\w-]+\)/g)].map(
    ([, page = 'charts']) => page
  );
  const shown = pages
    .map((page) => readFileSync(`content/docs/${page}.mdx`, 'utf8'))
    .concat(guide)
    .join('\n');

  const missing = charts
    .filter(isMoving)
    .map(({ file }) => file.replace('.tsx', ''))
    .filter((name) => !shown.includes(`"${name}"`));
  expect(missing).toEqual([]);
});

// Under the hand of people a chart answers at once, so its motion has to be off while they drag.
it('has no fixed motion in a chart that people drag', () => {
  const dragged = charts.filter(({ text }) => /\b(brushX|zoomX)\(/.test(text));
  expect(dragged.length).toBeGreaterThan(2);
  expect(
    dragged
      .filter(({ text }) => /svgAnimation: \{/.test(text) && !/svgAnimation: false/.test(text))
      .map(({ file }) => file)
  ).toEqual([]);
});
