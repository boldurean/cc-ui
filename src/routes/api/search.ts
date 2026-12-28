import { createFileRoute } from '@tanstack/react-router';
import { createFromSource } from 'fumadocs-core/search/server';
import { alsoCalled } from '@/lib/other-names';
import { bestFirst, readableContents } from '@/lib/search';
import { changelogUrl } from '@/lib/shared';
import { source } from '@/lib/source';

const server = createFromSource(source, {
  language: 'english',
  buildIndex: async ({ url, data }) => {
    const { structuredData } = await data.load();
    const { headings, contents } = structuredData;
    return {
      id: url,
      url,
      title: data.title,
      description: data.description,
      structuredData:
        url === changelogUrl
          ? { headings: [], contents: [] }
          : { headings, contents: [...alsoCalled(url), ...readableContents(contents)] },
    };
  },
});

const everyPage = 2000;

export const Route = createFileRoute('/api/search')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const query = new URL(request.url).searchParams.get('query')?.trim() ?? '';
        if (query === '') return Response.json([]);
        return Response.json(bestFirst(await server.search(query, { limit: everyPage }), query));
      },
    },
  },
});
