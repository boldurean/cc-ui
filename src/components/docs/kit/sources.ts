import { counts, homes, loaders, needs } from 'virtual:page-examples';
import { once } from '@/lib/once';
import site from '@/registry/site.json';

const itemSources = import.meta.glob<string>(
  ['/registry/default/ui/*.tsx', '/registry/default/{hooks,lib}/*.ts', '!**/*.test.ts'],
  { query: '?raw', import: 'default' }
);
const snippetSources = import.meta.glob<string>('/src/snippets/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const toInstallCode = (code: string) =>
  code
    .replaceAll('@/registry/default/ui/', '@/components/ui/')
    .replaceAll('@/registry/default/lib/', '@/lib/')
    .replaceAll('@/registry/default/hooks/', '@/hooks/')
    .replaceAll("'/pictures/", `'${site.url}/pictures/`);

type ItemFile = { path: string };

const itemFiles = import.meta.glob<ItemFile[]>('/registry/items/*.json', { import: 'files' });

const installedPath = (path: string) =>
  path.replace('registry/default/', '').replace(/^ui\//, 'components/ui/');

export const loadItemSources = once(async (item) => {
  const files = (await itemFiles[`/registry/items/${item}.json`]?.()) ?? [];
  return Promise.all(
    files.map(async ({ path }) => ({
      code: toInstallCode((await itemSources[`/${path}`]?.()) ?? ''),
      title: installedPath(path),
    }))
  );
});

export const snippetSource = (name: string) => snippetSources[`/src/snippets/${name}.tsx`];

const loadExamples = once(async (home) => (await loaders[home]?.())?.examples);

const loadExample = async (name: string) => (await loadExamples(homes[name] ?? ''))?.[name];

export const loadExampleSource = once(async (name) => (await loadExample(name))?.code);

export const loadExampleComponent = once(async (name) => (await loadExample(name))?.component);

const prepare = async (home: string) => {
  const names = Object.keys((await loadExamples(home)) ?? {});
  await Promise.all(names.flatMap((name) => [loadExampleComponent(name), loadExampleSource(name)]));
};

const enoughForOneScreen = 12;

const neededFirst = (homesOfPage: readonly string[]) =>
  typeof document === 'undefined' ? homesOfPage : homesOfPage.slice(0, enoughForOneScreen);

export const preloadExamples = (page: string) =>
  Promise.all(neededFirst(needs[page] ?? []).map(prepare));

export const sceneCount = (component: string) => counts[`scenes/${component}`] ?? 0;

export const componentNames = Object.keys(counts).flatMap((page) =>
  page.startsWith('scenes/') ? [page.slice('scenes/'.length)] : []
);
