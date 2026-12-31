import { describe, expect, it } from 'vitest';
import { sitemapXml } from '@/lib/sitemap';

describe('sitemapXml', () => {
  it('lists each page', () => {
    const xml = sitemapXml(['https://cc-ui.dev/', 'https://cc-ui.dev/docs/button']);
    expect(xml.match(/<url>/g)).toHaveLength(2);
    expect(xml).toContain('<loc>https://cc-ui.dev/docs/button</loc>');
  });
});
