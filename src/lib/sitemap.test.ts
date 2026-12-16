import { describe, expect, it } from 'vitest';
import changes from '@/lib/changes.json';
import { lastChanges, sitemapXml } from '@/lib/sitemap';

describe('lastChanges', () => {
  it('keeps the newest day of each page, in any order', () => {
    expect(
      lastChanges([
        'alert-2026-12-10',
        'alert-2026-12-16-2',
        'alert-2026-12-16',
        'alert-2026-12-15',
      ])
    ).toEqual({ alert: '2026-12-16' });
  });

  it('tells a page from one whose name starts the same', () => {
    expect(lastChanges(['alert-dialog-2026-12-15-4', 'alert-2026-12-10'])).toEqual({
      'alert-dialog': '2026-12-15',
      alert: '2026-12-10',
    });
  });

  it('reads every row of our own change logs', () => {
    const days = Object.values(lastChanges(changes.all));
    expect(days.length).toBeGreaterThan(50);
    expect(days.every((day) => /^\d{4}-\d{2}-\d{2}$/.test(day))).toBe(true);
  });
});

describe('sitemapXml', () => {
  it('lists each page, with a day only when there is one', () => {
    const xml = sitemapXml([
      { url: 'https://cc-ui.dev/', changed: undefined },
      { url: 'https://cc-ui.dev/docs/button', changed: '2026-12-16' },
    ]);
    expect(xml.match(/<url>/g)).toHaveLength(2);
    expect(xml.match(/<lastmod>/g)).toHaveLength(1);
    expect(xml).toContain('<loc>https://cc-ui.dev/docs/button</loc>');
  });
});
