import { existsSync } from 'node:fs';
import { expect, it } from 'vitest';
import { alsoCalled, isAlsoCalled, otherNames, otherNamesOf } from '@/lib/other-names';

it('gives other names only to pages that exist', () => {
  const lost = Object.keys(otherNames).filter((name) => !existsSync(`content/docs/${name}.mdx`));
  expect(lost).toEqual([]);
});

it('finds the names by the address of a page, and none for its scenes', () => {
  expect(otherNamesOf('/docs/dialog')).toContain('modal');
  expect(otherNamesOf('/docs/scenes/dialog')).toEqual([]);
});

it('says the names in one line that people can read in the results', () => {
  const content = alsoCalled('/docs/menu').map((line) => line.content);
  expect(content).toEqual(['Also called dropdown, dropdown menu, actions menu, or overflow menu']);
  expect(content.every(isAlsoCalled)).toBe(true);
  expect(alsoCalled('/docs/about')).toEqual([]);
});
