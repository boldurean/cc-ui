import { late } from '@/lib/late';

const loadScenes = () => import('@/components/docs/scenes');
export const Scenes = late(async () => (await loadScenes()).Scenes);
export const Task = late(async () => (await loadScenes()).Task);
export const Scene = late(async () => (await loadScenes()).Scene);

const loadChoices = () => import('@/components/docs/kit/choices');
export const Choices = late(async () => (await loadChoices()).Choices);
export const Choice = late(async () => (await loadChoices()).Choice);

const loadColors = () => import('@/components/docs/kit/colors');
export const Palette = late(async () => (await loadColors()).Palette);
export const Roles = late(async () => (await loadColors()).Roles);

const loadPrimitives = () => import('@/components/docs/kit/primitive-tables');
export const PrimitivesTable = late(async () => (await loadPrimitives()).PrimitivesTable);
export const AliasesTable = late(async () => (await loadPrimitives()).AliasesTable);

const loadToast = () => import('@/registry/default/ui/toast');
export const ToastProvider = late(async () => (await loadToast()).ToastProvider);
export const AnchoredToastProvider = late(async () => (await loadToast()).AnchoredToastProvider);

export const Checks = late(async () => (await import('@/components/docs/kit/checks')).Checks);
export const GuidelineSwitch = late(
  async () => (await import('@/components/docs/kit/guideline-switch')).GuidelineSwitch
);

export const StartFromJob = late(
  async () => (await import('@/components/docs/kit/start-from-job')).StartFromJob
);

export const AllComponents = late(
  async () => (await import('@/components/docs/kit/all-components')).AllComponents
);

export const CheckYourScreen = late(
  async () => (await import('@/components/docs/check/check-your-screen')).CheckYourScreen
);

export const WatchExample = late(
  async () => (await import('@/components/docs/check/watch-example')).WatchExample
);

type Part = { ready: () => Promise<unknown> };

const toastParts = [ToastProvider, AnchoredToastProvider];
const partsOf: Partial<Record<string, readonly Part[]>> = {
  index: [StartFromJob],
  lint: [GuidelineSwitch],
  about: [Checks],
  'which-component': [Choices, Choice],
  check: [CheckYourScreen, WatchExample],
  colors: [Palette, Roles],
  primitives: [PrimitivesTable, AliasesTable],
  components: [AllComponents, ...toastParts],
  toast: toastParts,
  'scenes/toast': toastParts,
};
const sceneParts = [Scenes, Task, Scene];

export const preloadParts = (page: string) =>
  Promise.all(
    [...(partsOf[page] ?? []), ...(page.startsWith('scenes/') ? sceneParts : [])].map(({ ready }) =>
      ready()
    )
  );
