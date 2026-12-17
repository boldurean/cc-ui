import type { Plugin } from 'vite';

type PageExamples = Record<string, string[]>;

export const examplesIn: (text: string, examples: readonly string[]) => string[];
export const homeOf: (example: string, pages: PageExamples) => string | undefined;
export const homesOf: (pages: PageExamples) => PageExamples;
export const readPageExamples: (root: string) => PageExamples;
export const pageExamples: (root: string) => Plugin;
export const fileGroups: {
  includeDependenciesRecursively: boolean;
  groups: { name: (id: string) => string | null }[];
};
