import { describe, expect, it } from 'vitest';
import {
  breadcrumbs,
  componentDescription,
  componentShare,
  componentTitle,
  movedHostUrl,
  pictureMeta,
  shareMeta,
} from '@/lib/meta';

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

  it('says what people build with in a search result', () => {
    expect(componentTitle(guide)).toBe('React Date picker component – CC UI');
    expect(componentTitle({ ...guide, inScenes: true })).toBe('React Date picker examples – CC UI');
    expect(componentDescription(guide)).toContain('React and Tailwind CSS');
  });

  it('keeps the plain name in a shared link', () => {
    const share = componentShare(guide);
    expect(share).toEqual({ title: 'Date picker – CC UI', description: guide.description });
    const tags = shareMeta({ title: 'For search', description: 'For search', path: '/', share });
    expect(tags).toContainEqual({ title: 'For search' });
    expect(tags).toContainEqual({ property: 'og:title', content: 'Date picker – CC UI' });
    expect(tags).toContainEqual({ name: 'twitter:title', content: 'Date picker – CC UI' });
  });

  it('gives the picture an address of its own for each version', () => {
    expect(pictureMeta({ slug: 'alert', title: 'Alert' }).at(0)?.content).toMatch(
      /\/og\/alert\.png\?v=\d+$/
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
