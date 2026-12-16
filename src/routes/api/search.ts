import { createFileRoute } from '@tanstack/react-router';
import { createFromSource } from 'fumadocs-core/search/server';
import { bestFirst, readableContents } from '@/lib/search';
import { changelogUrl } from '@/lib/shared';
import { source } from '@/lib/source';

// The changelog repeats the change log of every page, so it would answer every query. People find
// it by its name, and a change on the page it belongs to.
const server = createFromSource(source, {
  // https://docs.orama.com/docs/orama-js/supported-languages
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
          : { headings, contents: readableContents(contents) },
    };
  },
});

// High enough for every page that has the word, so the page with that name is among them.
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
