import { counts, homes, loaders, needs } from 'virtual:page-examples';
import { once } from '@/lib/once';

const uiSources = import.meta.glob<string>('/registry/default/ui/*.tsx', {
  query: '?raw',
  import: 'default',
});
const snippetSources = import.meta.glob<string>('/src/snippets/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const toInstallCode = (code: string) =>
  code
    .replaceAll('@/registry/default/ui/', '@/components/ui/')
    .replaceAll('@/registry/default/lib/', '@/lib/');

/** The code of one component. People see it only once they ask for it, so it loads then. */
export const loadUiSource = once(
  async (item) => (await uiSources[`/registry/default/ui/${item}.tsx`]?.()) ?? ''
);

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

/** How many scenes a component has. Their page lies next to its guide. */
export const sceneCount = (component: string) => counts[`scenes/${component}`] ?? 0;

/** The slugs of all components: each of them has a page with scenes. */
export const componentNames = Object.keys(counts).flatMap((page) =>
  page.startsWith('scenes/') ? [page.slice('scenes/'.length)] : []
);
