import { createMiddleware, createCsrfMiddleware, createStart } from '@tanstack/react-start';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';
import { redirect } from '@tanstack/react-router';
import { movedHostUrl } from '@/lib/meta';
import { docsRoute } from '@/lib/shared';

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
});

const movedHostMiddleware = createMiddleware().server(({ next, request }) => {
  const target = movedHostUrl(request.url);
  if (target) {
    throw redirect({ href: target, statusCode: 301 });
  }
  return next();
});

const llmMiddleware = createMiddleware().server(({ next, request }) => {
  const url = new URL(request.url);

  if (
    url.pathname.startsWith(docsRoute) &&
    !/\.(md|txt)$/.test(url.pathname) &&
    isMarkdownPreferred(request)
  ) {
    url.pathname += '.md';

    throw redirect({ href: url.href, headers: { Vary: 'Accept' } });
  }

  return next();
});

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
