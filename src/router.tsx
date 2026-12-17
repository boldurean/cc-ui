import { createRouter as createTanStackRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import { preloadFirstPage } from '@/components/docs/page-files';
import { NotFound } from '@/components/not-found';
import { followNewBuild } from '@/lib/new-build';

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    defaultPreload: 'intent',
    scrollRestoration: true,
    defaultNotFoundComponent: NotFound,
    hydrate: preloadFirstPage,
  });
  followNewBuild(router);
  return router;
}
