type PageExample = { component: import('react').ComponentType; code: string };

// Built by scripts/page-examples.mjs.
declare module 'virtual:page-examples' {
  /** Loads the examples that live with a page, all in one file. */
  export const loaders: Record<string, () => Promise<{ examples: Record<string, PageExample> }>>;
  /** The page each example lives with. */
  export const homes: Record<string, string>;
  /** The files a page needs. Most need one, a page that shows a neighbor's example needs two. */
  export const needs: Record<string, readonly string[]>;
  /** How many examples a page shows. */
  export const counts: Record<string, number>;
}
