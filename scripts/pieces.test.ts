import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { slugOf } from '@/components/docs/kit/choices';
import { pieceGroups, piecesIn } from '@/components/docs/kit/pieces';

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');
const { pages } = JSON.parse(read('content/docs/meta.json')) as { pages: string[] };

const titleOf = (slug: string) => /^title: (.+)$/m.exec(read(`content/docs/${slug}.mdx`))?.at(1);
const components = readdirSync(new URL('content/docs/', root))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.replace(/\.mdx$/, ''))
  .filter((slug) => !pages.includes(slug));

const pieces = pieceGroups.flatMap(piecesIn);

describe('the page with every component', () => {
  it('shows each component once, by the name of its own page', () => {
    expect(pieces.map(({ component }) => component).toSorted()).toEqual(
      components.map(titleOf).toSorted()
    );
  });

  it('links each name to a page that exists', () => {
    expect(pieces.map(({ component }) => slugOf(component)).toSorted()).toEqual(
      components.toSorted()
    );
  });

  it.each(pieces)('$component has an example, and says what to try', ({ example, tip }) => {
    expect(existsSync(new URL(`registry/default/examples/${example}.tsx`, root))).toBe(true);
    expect(tip.length).toBeGreaterThan(0);
  });
});
