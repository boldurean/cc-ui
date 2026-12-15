import type { ComponentType } from 'react';

type ExampleModule = Record<string, ComponentType>;

const uiSources = import.meta.glob<string>('/registry/default/ui/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const snippetSources = import.meta.glob<string>('/src/snippets/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
// There are hundreds of examples, so a page loads only its own.
const exampleSources = import.meta.glob<string>('/registry/default/examples/*.tsx', {
  query: '?raw',
  import: 'default',
});
const exampleModules = import.meta.glob<ExampleModule>('/registry/default/examples/*.tsx');

const exampleFolder = '/registry/default/examples/';
const examplePath = (name: string) => `${exampleFolder}${name}.tsx`;

// Keeps the promise of each name, because use() needs the same one on every render.
const once = <Value>(load: (name: string) => Promise<Value>) => {
  const started = new Map<string, Promise<Value>>();

  return (name: string) => {
    const running = started.get(name);
    if (running) return running;

    const first = load(name);
    started.set(name, first);
    return first;
  };
};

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

export const loadExampleSource = once(async (name) => await exampleSources[examplePath(name)]?.());

export const loadExampleComponent = once(async (name) => {
  const module = await exampleModules[examplePath(name)]?.();
  return Object.values(module ?? {}).at(0);
});

// Loads all examples of a page at once, so they don't wait for each other.
export const preloadExamples = (page: string) =>
  Promise.all(
    Object.keys(exampleModules)
      .filter((path) => path.startsWith(`${exampleFolder}${page}-`))
      .map((path) => path.slice(exampleFolder.length, -'.tsx'.length))
      .flatMap((name) => [loadExampleComponent(name), loadExampleSource(name)])
  );
