import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const { items } = JSON.parse(readFileSync('registry.json', 'utf8')) as {
  items: { name: string; docs?: string }[];
};

it('names the page of an item that has one of its own', () => {
  const wrong = items
    .filter(({ name, docs }) => docs && existsSync(`content/docs/${name}.mdx`))
    .filter(({ name, docs }) => !docs?.endsWith(`/docs/${name}.md`));
  expect(wrong.map(({ name }) => name)).toEqual([]);
});
