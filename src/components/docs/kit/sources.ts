import { homes, loaders, needs } from 'virtual:page-examples';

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

// There are hundreds of examples, so a page loads only its own, all in one file.
const loadExamples = once(async (home) => (await loaders[home]?.())?.examples);

const loadExample = async (name: string) => (await loadExamples(homes[name] ?? ''))?.[name];

export const loadExampleSource = once(async (name) => (await loadExample(name))?.code);

export const loadExampleComponent = once(async (name) => (await loadExample(name))?.component);

const prepare = async (home: string) => {
  const names = Object.keys((await loadExamples(home)) ?? {});
  await Promise.all(names.flatMap((name) => [loadExampleComponent(name), loadExampleSource(name)]));
};

/** Gets the examples of a page ready, so none of them pops in later. */
export const preloadExamples = (page: string) => Promise.all((needs[page] ?? []).map(prepare));
