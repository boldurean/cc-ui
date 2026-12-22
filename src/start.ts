import { createMiddleware, createCsrfMiddleware, createStart } from '@tanstack/react-start';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';
import { redirect } from '@tanstack/react-router';
import { movedHostUrl } from '@/lib/meta';
import { docsRoute } from '@/lib/shared';

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
});

// The site moved to cc-ui.dev. A page asked for at an old address redirects there for good.
const movedHostMiddleware = createMiddleware().server(({ next, request }) => {
  const target = movedHostUrl(request.url);
  if (target) {
    throw redirect({ href: target, statusCode: 301 });
  }
  return next();
});

const llmMiddleware = createMiddleware().server(({ next, request }) => {
  const url = new URL(request.url);

  // files like `/docs/page.md` are served by their routes
  if (
    url.pathname.startsWith(docsRoute) &&
    !/\.(md|txt)$/.test(url.pathname) &&
    isMarkdownPreferred(request)
  ) {
    url.pathname += '.md';

    // this URL has two representations, selected by `Accept`
    throw redirect({ href: url.href, headers: { Vary: 'Accept' } });
  }

  return next();
});

// Every answer names the files of its release, and the theme of whoever asked is in it. So a browser,
// or a network on the way, asks again before it shows one it kept.
const freshMiddleware = createMiddleware().server(async ({ next }) => {
  const result = await next();
  if (!result.response.headers.has('cache-control')) {
    result.response.headers.set('cache-control', 'private, no-cache');
  }
  return result;
});

export const startInstance = createStart(() => {
  return {
    requestMiddleware: [freshMiddleware, movedHostMiddleware, csrfMiddleware, llmMiddleware],
  };
});
