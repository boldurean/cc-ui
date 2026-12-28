import { createRouter as createTanStackRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import { preloadFirstPage } from '@/components/docs/page-files';
import { NotFound, PageError } from '@/components/page-notices';
import { hasMoved, keepFirstPlace } from '@/lib/first-place';
import { followNewBuild, keepServerPage } from '@/lib/new-build';

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    defaultPreload: 'intent',
    scrollRestoration: hasMoved,
    defaultNotFoundComponent: NotFound,
    defaultErrorComponent: PageError,
    hydrate: () => preloadFirstPage().catch(keepServerPage),
  });
  followNewBuild(router);
  keepFirstPlace(router);
  return router;
}
