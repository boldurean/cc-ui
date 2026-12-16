import { describe, expect, it } from 'vitest';
import { breadcrumbs, componentDescription, componentTitle, movedHostUrl } from '@/lib/meta';

describe('movedHostUrl', () => {
  it('sends an old address to the same page on cc-ui.dev', () => {
    expect(movedHostUrl('https://ui.boldurean.com/docs/button?tab=code')).toBe(
      'https://cc-ui.dev/docs/button?tab=code'
    );
    expect(movedHostUrl('https://ui.boldurean.com/')).toBe('https://cc-ui.dev/');
  });

  it('leaves the site itself and other hosts alone', () => {
    expect(movedHostUrl('https://cc-ui.dev/docs')).toBeUndefined();
    expect(movedHostUrl('http://localhost:3000/docs')).toBeUndefined();
  });
});

describe('what a search result shows for a component', () => {
  const guide = {
    title: 'Date picker',
    description:
      'A date picker opens a calendar from a button, so a form field stays one line tall.',
    examples: 14,
    inScenes: false,
  };

  it('names the component first and then what people build with', () => {
    expect(componentTitle(guide)).toBe('Date picker for React and Tailwind – CC UI');
    expect(componentTitle({ ...guide, inScenes: true })).toBe(
      'Date picker examples for React and Tailwind – CC UI'
    );
  });

  it('keeps the sentence of the guide', () => {
    expect(componentDescription(guide)).toMatch(/^A date picker opens a calendar/);
    expect(componentDescription(guide)).toContain('14 examples');
  });

  it('numbers the path from one, with whole addresses', () => {
    const { children } = breadcrumbs([
      { name: 'CC UI', path: '/docs' },
      { name: 'Button', path: '/docs/button' },
    ]);
    const { itemListElement } = JSON.parse(children) as {
      itemListElement: { position: number; item: string }[];
    };
    expect(itemListElement.map(({ position, item }) => [position, item])).toEqual([
      [1, 'https://cc-ui.dev/docs'],
      [2, 'https://cc-ui.dev/docs/button'],
    ]);
  });
});
