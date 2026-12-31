const entryOf = (url: string) => `  <url>\n    <loc>${url}</loc>\n  </url>`;

export const sitemapXml = (urls: readonly string[]) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(entryOf),
    '</urlset>',
    '',
  ].join('\n');
