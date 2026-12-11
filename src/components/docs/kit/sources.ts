import type { ComponentType } from 'react';

type ExampleModule = Record<string, ComponentType>;

const uiSources = import.meta.glob<string>('/registry/default/ui/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const exampleSources = import.meta.glob<string>('/registry/default/examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const snippetSources = import.meta.glob<string>('/src/snippets/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const exampleModules = import.meta.glob<ExampleModule>('/registry/default/examples/*.tsx', {
  eager: true,
});

const examplePath = (name: string) => `/registry/default/examples/${name}.tsx`;

export const toInstallCode = (code: string) =>
  code
    .replaceAll('@/registry/default/ui/', '@/components/ui/')
    .replaceAll('@/registry/default/lib/', '@/lib/');

export const uiSource = (item: string) => uiSources[`/registry/default/ui/${item}.tsx`];

// Every component file by name, such as dialog.tsx.
export const uiFiles = Object.entries(uiSources).map(([path, code]) => ({
  file: path.split('/').at(-1) ?? path,
  code,
}));

export const snippetSource = (name: string) => snippetSources[`/src/snippets/${name}.tsx`];

export const exampleSource = (name: string) => exampleSources[examplePath(name)];

export const exampleComponent = (name: string) =>
  Object.values(exampleModules[examplePath(name)] ?? {}).at(0);
