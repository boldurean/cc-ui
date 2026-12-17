import { preloadParts } from '@/components/docs/kit/page-parts';
import { preloadDrawing } from '@/drawings/load';
import { docs } from '@/lib/docs';
import { docsRoute } from '@/lib/shared';

/** The files a page of the docs is made of: its text, its drawing and the parts only it shows. */
export const preloadPage = (address: string) => {
  const page = address === '' ? 'index' : address;
  return Promise.all([
    docs.getPage(`${page}.mdx`)?.preload(),
    preloadDrawing(page.replace(/^scenes\//, '')),
    preloadParts(page),
  ]);
};

/** Has the page ready before React takes over its HTML. On a phone the menu finds out right then that
 *  the screen is narrow, and React throws away an article that still waits for a file. */
export const preloadFirstPage = async () => {
  const { pathname } = window.location;
  if (!pathname.startsWith(docsRoute)) return;
  await preloadPage(pathname.slice(docsRoute.length).replaceAll(/^\/|\/$/g, ''));
};
