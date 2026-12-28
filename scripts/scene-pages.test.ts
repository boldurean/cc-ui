import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const folder = new URL('../content/docs/scenes/', import.meta.url);
const pages = readdirSync(folder).map((file) => ({
  file,
  text: readFileSync(new URL(file, folder), 'utf8'),
}));

const gridsIn = (text: string) =>
  (text.match(/<Task [\s\S]*?<\/Task>/g) ?? [text]).map((grid) =>
    [...grid.matchAll(/<Scene name="([\w-]+)"([^>]*)>/g)].map(([, name, props]) => ({
      name,
      wide: props?.includes('wide') ?? false,
    }))
  );

const leavesHole = (grid: readonly { wide: boolean }[]) =>
  grid
    .map(({ wide }) => (wide ? 'w' : 'n'))
    .join('')
    .split('w')
    .some((run) => run.length % 2 === 1);

describe.each(pages)('scenes/$file', ({ file, text }) => {
  it('has a guide next to it', () => {
    expect(existsSync(new URL(`../${file}`, folder))).toBe(true);
  });

  it('gives every scene a name', () => {
    expect(text.match(/^### /gm)).toHaveLength(text.match(/<Scene /g)?.length ?? 0);
  });

  it('leaves no hole in the grid', () => {
    expect(gridsIn(text).filter(leavesHole)).toEqual([]);
  });
});
