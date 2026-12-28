import { preloadParts } from '@/components/docs/kit/page-parts';
import { preloadDrawing } from '@/drawings/load';
import { docs } from '@/lib/docs';
import { docsRoute } from '@/lib/shared';

export const preloadPage = (address: string) => {
  const page = address === '' ? 'index' : address;
  return Promise.all([
    docs.getPage(`${page}.mdx`)?.preload(),
    preloadDrawing(page.replace(/^scenes\//, '')),
    preloadParts(page),
  ]);
};

export const preloadFirstPage = async () => {
  const { pathname } = window.location;
  if (!pathname.startsWith(docsRoute)) return;
  await preloadPage(pathname.slice(docsRoute.length).replaceAll(/^\/|\/$/g, ''));
};
