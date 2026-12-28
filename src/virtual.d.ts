type PageExample = { component: import('react').ComponentType; code: string };

declare module 'virtual:page-examples' {
  export const loaders: Record<string, () => Promise<{ examples: Record<string, PageExample> }>>;
  export const homes: Record<string, string>;
  export const needs: Record<string, readonly string[]>;
  export const counts: Record<string, number>;
}
