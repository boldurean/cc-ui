import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { choicePictures } from '@/components/docs/kit/choice-pictures';
import { slugOf } from '@/components/docs/kit/choices';

const docs = new URL('../content/docs/', import.meta.url);
const page = readFileSync(new URL('which-component.mdx', docs), 'utf8');
const named = [...page.matchAll(/<Choice component="([^"]+)"/g)].map(([, name = '']) => name);
const components = [...new Set(named)];

describe('the page that helps to choose', () => {
  it.each(components)('%s has a page and a picture', (component) => {
    expect(existsSync(new URL(`${slugOf(component)}.mdx`, docs))).toBe(true);
    expect(choicePictures[slugOf(component)]).toBeDefined();
  });

  it('shows every picture there is', () => {
    expect(components.map(slugOf).toSorted()).toEqual(Object.keys(choicePictures).toSorted());
  });
});
