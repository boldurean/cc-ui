// The list of pages for search engines. Its dates come from the change logs of the pages.
export type SitemapPage = { url: string; changed?: string };

const dated = /^(?<page>.+?)-(?<day>\d{4}-\d{2}-\d{2})(?:-\d+)?$/;

const laterOf = (first: string | undefined, second: string) =>
  first !== undefined && first > second ? first : second;

// Rows look like alert-dialog-2026-12-15-2: the page, the day, and a number when a day has several.
export const lastChanges = (rows: readonly string[]) =>
  rows.reduce<Record<string, string>>((days, row) => {
    const { page, day } = dated.exec(row)?.groups ?? {};
    return page === undefined || day === undefined
      ? days
      : { ...days, [page]: laterOf(days[page], day) };
  }, {});

const entryOf = ({ url, changed }: SitemapPage) =>
  [
    '  <url>',
    `    <loc>${url}</loc>`,
    ...(changed === undefined ? [] : [`    <lastmod>${changed}</lastmod>`]),
    '  </url>',
  ].join('\n');

export const sitemapXml = (pages: readonly SitemapPage[]) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(entryOf),
    '</urlset>',
    '',
  ].join('\n');
