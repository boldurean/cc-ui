import { counts, homes, loaders, needs } from 'virtual:page-examples';
import { once } from '@/lib/once';
import site from '@/registry/site.json';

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
    .replaceAll('@/registry/default/lib/', '@/lib/')
    .replaceAll("'/pictures/", `'${site.url}/pictures/`);

export const loadUiSource = once(
  async (item) => (await uiSources[`/registry/default/ui/${item}.tsx`]?.()) ?? ''
);

export const snippetSource = (name: string) => snippetSources[`/src/snippets/${name}.tsx`];

const loadExamples = once(async (home) => (await loaders[home]?.())?.examples);

const loadExample = async (name: string) => (await loadExamples(homes[name] ?? ''))?.[name];

export const loadExampleSource = once(async (name) => (await loadExample(name))?.code);

export const loadExampleComponent = once(async (name) => (await loadExample(name))?.component);

const prepare = async (home: string) => {
  const names = Object.keys((await loadExamples(home)) ?? {});
  await Promise.all(names.flatMap((name) => [loadExampleComponent(name), loadExampleSource(name)]));
};

export const preloadExamples = (page: string) => Promise.all((needs[page] ?? []).map(prepare));

export const sceneCount = (component: string) => counts[`scenes/${component}`] ?? 0;

export const componentNames = Object.keys(counts).flatMap((page) =>
  page.startsWith('scenes/') ? [page.slice('scenes/'.length)] : []
);
