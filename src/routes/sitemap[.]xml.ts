import { createFileRoute } from '@tanstack/react-router';
import changes from '@/lib/changes.json';
import { absoluteUrl } from '@/lib/meta';
import { lastChanges, sitemapXml } from '@/lib/sitemap';
import { source } from '@/lib/source';

const days = lastChanges(changes.all);
const newest = Object.values(days).toSorted().at(-1);

// The scenes of a component change together with its guide, and the changelog with every page.
const changedOn = (slugs: readonly string[]) =>
  slugs.at(-1) === 'changelog' ? newest : days[slugs.at(-1) ?? 'index'];

const sitemap = () =>
  sitemapXml([
    { url: absoluteUrl('/') },
    ...source
      .getPages()
      .map(({ url, slugs }) => ({ url: absoluteUrl(url), changed: changedOn(slugs) })),
  ]);

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }),
    },
  },
});
