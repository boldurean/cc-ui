import { createFileRoute } from '@tanstack/react-router';
import { absoluteUrl } from '@/lib/meta';
import { sitemapXml } from '@/lib/sitemap';
import { source } from '@/lib/source';

const sitemap = () =>
  sitemapXml([absoluteUrl('/'), ...source.getPages().map(({ url }) => absoluteUrl(url))]);

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }),
    },
  },
});
