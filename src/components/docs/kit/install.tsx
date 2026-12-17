import { Suspense, use, useState } from 'react';
import site from '@/registry/site.json';
import { CodeBlock } from '@/components/docs/kit/code-block';
import { Step, Steps } from '@/components/docs/kit/steps';
import { loadUiSource, toInstallCode } from '@/components/docs/kit/sources';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const managers = ['pnpm', 'npm', 'bun', 'yarn'] as const;
type Manager = (typeof managers)[number];

const runners: Record<Manager, string> = {
  pnpm: 'pnpm dlx',
  npm: 'npx',
  bun: 'bunx --bun',
  yarn: 'yarn dlx',
};
const adders: Record<Manager, string> = {
  pnpm: 'pnpm add',
  npm: 'npm install',
  bun: 'bun add',
  yarn: 'yarn add',
};

// Items come from the registry on our site. The command names the full URL, so it works without
// any setup and never asks shadcn's public index who @cc is.
export const registryItem = (item: string) => `${site.url}/r/${item}.json`;

export const addCommand = (manager: Manager, item: string) =>
  `${runners[manager]} shadcn@latest add ${registryItem(item)}`;

export const dependencyCommand = (manager: Manager, dependencies: readonly string[]) =>
  `${adders[manager]} ${dependencies.join(' ')}`;

// Tab values come back from Base UI untyped. Only our own managers are let through.
const toManager = (value: unknown): Manager =>
  managers.find((manager) => manager === value) ?? 'pnpm';

type ManagerTabsProps = { value: Manager; onChange: (manager: Manager) => void };

const ManagerTabs = ({ value, onChange }: ManagerTabsProps) => (
  <Tabs value={value} onValueChange={(next) => onChange(toManager(next))}>
    <TabsList variant="underline" size="sm" aria-label="Package manager">
      {managers.map((manager) => (
        <TabsTab key={manager} value={manager} className="font-mono text-xs sm:text-xs">
          {manager}
        </TabsTab>
      ))}
    </TabsList>
  </Tabs>
);

const SourceBlock = ({ item }: { item: string }) => (
  <CodeBlock title={`components/ui/${item}.tsx`} code={toInstallCode(use(loadUiSource(item)))} />
);

type InstallProps = { item: string; dependencies?: readonly string[] };

export const Install = ({ item, dependencies = [] }: InstallProps) => {
  const [manager, setManager] = useState<Manager>('pnpm');
  const tabs = <ManagerTabs value={manager} onChange={setManager} />;

  return (
    <Tabs defaultValue="cli" className="not-prose my-4">
      <TabsList size="sm" aria-label="Install with">
        <TabsTab value="cli">CLI</TabsTab>
        <TabsTab value="manual">Manual</TabsTab>
      </TabsList>
      <TabsPanel value="cli">
        <CodeBlock lang="bash" title={tabs} code={addCommand(manager, item)} lineNumbers={false} />
      </TabsPanel>
      <TabsPanel value="manual">
        <Steps>
          {dependencies.length > 0 ? (
            <Step title="Install the dependencies.">
              <CodeBlock
                lang="bash"
                title={tabs}
                code={dependencyCommand(manager, dependencies)}
                lineNumbers={false}
              />
            </Step>
          ) : null}
          <Step title="Copy the source into your project.">
            <Suspense>
              <SourceBlock item={item} />
            </Suspense>
          </Step>
          <Step title="Update the import paths to match your project." />
        </Steps>
      </TabsPanel>
    </Tabs>
  );
};
