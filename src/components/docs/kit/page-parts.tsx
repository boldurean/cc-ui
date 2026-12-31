import { patternAt } from '@/components/docs/kit/patterns';
import { late } from '@/lib/late';

const loadScenes = () => import('@/components/docs/scenes');
export const Scenes = late(async () => (await loadScenes()).Scenes);
export const Task = late(async () => (await loadScenes()).Task);
export const Scene = late(async () => (await loadScenes()).Scene);
export const Case = late(async () => (await loadScenes()).Case);

const loadChoices = () => import('@/components/docs/kit/choices');
export const Choices = late(async () => (await loadChoices()).Choices);
export const Choice = late(async () => (await loadChoices()).Choice);

const loadColors = () => import('@/components/docs/kit/colors');
export const Palette = late(async () => (await loadColors()).Palette);
export const Roles = late(async () => (await loadColors()).Roles);
export const ColorJobs = late(async () => (await loadColors()).ColorJobs);
export const ColorJob = late(async () => (await loadColors()).ColorJob);

const loadPrimitives = () => import('@/components/docs/kit/primitive-tables');
export const PrimitivesTable = late(async () => (await loadPrimitives()).PrimitivesTable);
export const AliasesTable = late(async () => (await loadPrimitives()).AliasesTable);

const loadToast = () => import('@/registry/default/ui/toast');
export const ToastProvider = late(async () => (await loadToast()).ToastProvider);
export const AnchoredToastProvider = late(async () => (await loadToast()).AnchoredToastProvider);

const loadPrinciples = () => import('@/components/docs/kit/principles');
export const Principle = late(async () => (await loadPrinciples()).Principle);
export const PrinciplePicture = late(async () => (await loadPrinciples()).PrinciplePicture);
export const RuleLinks = late(async () => (await loadPrinciples()).RuleLinks);
export const RuleLink = late(async () => (await loadPrinciples()).RuleLink);

const loadTheme = () => import('@/components/docs/kit/theme');
export const ThemeSample = late(async () => (await loadTheme()).ThemeSample);
export const ThemeLooks = late(async () => (await loadTheme()).ThemeLooks);

export const PatternList = late(
  async () => (await import('@/components/docs/kit/pattern-list')).PatternList
);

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
  patterns: [PatternList],
  principles: [Principle, PrinciplePicture, RuleLinks, RuleLink],
  theming: [ThemeSample, ThemeLooks],
  check: [CheckYourScreen, WatchExample],
  colors: [Palette, Roles, ColorJobs, ColorJob],
  primitives: [PrimitivesTable, AliasesTable],
  components: [AllComponents, ...toastParts],
  toast: toastParts,
  'scenes/toast': toastParts,
};
const sceneParts = [Scenes, Task, Scene];
const patternParts = [Case, Choices, Choice];

const sharedParts = (page: string) => {
  if (page.startsWith('scenes/')) return sceneParts;
  return patternAt(page) ? patternParts : [];
};

export const preloadParts = (page: string) =>
  Promise.all([...(partsOf[page] ?? []), ...sharedParts(page)].map(({ ready }) => ready()));
