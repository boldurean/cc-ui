import { useHydrated } from '@tanstack/react-router';
import { type ComponentType, createElement, use } from 'react';
import { CodePanel } from '@/components/docs/kit/code-block';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { holdStill, sceneClass } from '@/components/docs/kit/hold-still';
import {
  framedExamples,
  previewClass,
  resizedExamples,
} from '@/components/docs/kit/preview-widths';
import { ResizedWindow } from '@/components/docs/kit/resized-window';
import { Sleeping } from '@/components/docs/kit/sleeping';
import {
  loadExampleComponent,
  loadExampleSource,
  toInstallCode,
} from '@/components/docs/kit/sources';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';
import { cn } from 'cn';

type PreviewProps = {
  name: string;
  component: ComponentType;
  scene: boolean;
  className?: string;
};

const Preview = ({ name, component, scene, className }: PreviewProps) => {
  const height = framedExamples[name];
  const isHydrated = useHydrated();
  if (resizedExamples.has(name)) return <ResizedWindow name={name} />;
  if (height !== undefined)
    return (
      <FramePanel className="overflow-hidden p-0">
        {isHydrated ? (
          // oxlint-disable-next-line react/iframe-missing-sandbox
          <iframe
            title={`${name} example`}
            src={`/examples/${name}`}
            loading="lazy"
            className="block w-full"
            style={{ height }}
          />
        ) : (
          <div style={{ height }} />
        )}
      </FramePanel>
    );

  return (
    <FramePanel
      className={cn(
        'flex min-h-48 items-center justify-center p-8 font-sans text-foreground max-sm:px-2',
        scene ? sceneClass : previewClass(name),
        className
      )}
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      <div data-slot="preview" className="min-w-0 max-w-full">
        {createElement(component)}
      </div>
    </FramePanel>
  );
};

type ExampleProps = {
  name: string;
  scene?: boolean;
  highlight?: readonly number[];
  className?: string;
};

export const Demo = ({ name }: { name: string }) => {
  const Component = use(loadExampleComponent(name));

  if (!Component) {
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;
  }

  return createElement(Component);
};

const LiveExample = ({ name, scene = false, highlight, className }: ExampleProps) => {
  const Component = use(loadExampleComponent(name));
  const code = use(loadExampleSource(name));

  if (!Component || code === undefined) {
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;
  }

  return (
    <Frame>
      <Tabs defaultValue="preview" className="gap-1">
        <div className="flex items-center justify-between p-1">
          <TabsList size="sm" aria-label="Example view">
            <TabsTab value="preview">Preview</TabsTab>
            <TabsTab value="code">Code</TabsTab>
          </TabsList>
          <span className="flex items-center gap-1">
            <span className="font-mono text-xs leading-4 text-muted-foreground max-[22.5rem]:sr-only">
              {name}
            </span>
            <CopyButton value={toInstallCode(code).trimEnd()} />
          </span>
        </div>
        <TabsPanel value="preview">
          <Preview name={name} component={Component} scene={scene} className={className} />
        </TabsPanel>
        <TabsPanel value="code">
          <CodePanel code={toInstallCode(code)} highlight={highlight} />
        </TabsPanel>
      </Tabs>
    </Frame>
  );
};

export const Example = (props: ExampleProps) => (
  <Sleeping
    className={cn('not-prose my-4', framedExamples[props.name] !== undefined && 'lg:-mx-10')}
  >
    <LiveExample {...props} />
  </Sleeping>
);
