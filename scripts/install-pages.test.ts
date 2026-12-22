import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const { items } = JSON.parse(readFileSync('registry.json', 'utf8')) as {
  items: { name: string; docs?: string }[];
};

// The install command prints the page of what people installed. Fifteen kinds of charts install the
// same item, and the last of them once stood there instead of the page Charts.
it('names the page of an item that has one of its own', () => {
  const wrong = items
    .filter(({ name, docs }) => docs && existsSync(`content/docs/${name}.mdx`))
    .filter(({ name, docs }) => !docs?.endsWith(`/docs/${name}.md`));
  expect(wrong.map(({ name }) => name)).toEqual([]);
});
