import { createFileRoute } from '@tanstack/react-router';
import { absoluteUrl } from '@/lib/meta';
import { docsLlms } from '@/lib/source';

// The Markdown is a copy of the page for agents. The header tells a search which of the two to show.
const asCopy = (response: Response, pathname: string) =>
  new Response(response.body, {
    status: response.status,
    headers: {
      ...Object.fromEntries(response.headers),
      Link: `<${absoluteUrl(pathname.replace(/\.md$/, ''))}>; rel="canonical"`,
    },
  });

export const Route = createFileRoute('/docs/{$}.md')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { pathname } = new URL(request.url);
        const response = await docsLlms.serve(pathname);
        return response ? asCopy(response, pathname) : new Response(null, { status: 404 });
      },
    },
  },
});
