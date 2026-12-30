import { useHydrated } from '@tanstack/react-router';
import { type ComponentType, createElement } from 'react';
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
import { isExampleReady, toInstallCode, useExample } from '@/components/docs/kit/sources';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';
import { cn } from 'cn';

type PreviewProps = {
  name: string;
  component: ComponentType;
  scene: boolean;
  className?: string;
};

const wideEnoughForALaptop =
  '@max-[48rem]:[--shrink:0.86] @max-[42rem]:[--shrink:0.74] @max-[36rem]:[--shrink:1]';

const Preview = ({ name, component, scene, className }: PreviewProps) => {
  const height = framedExamples[name];
  const isHydrated = useHydrated();
  if (resizedExamples.has(name)) return <ResizedWindow name={name} />;
  if (height !== undefined)
    return (
      <FramePanel className="@container overflow-hidden p-0">
        <div style={{ height }}>
          {isHydrated && (
            // oxlint-disable-next-line react/iframe-missing-sandbox
            <iframe
              title={`${name} example`}
              src={`/examples/${name}`}
              loading="lazy"
              className={cn(
                'block h-[calc(100%/var(--shrink))] w-[calc(100%/var(--shrink))] origin-top-left scale-(--shrink) [--shrink:1]',
                wideEnoughForALaptop
              )}
            />
          )}
        </div>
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
  const example = useExample(name);

  if (!example) {
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;
  }

  return createElement(example.component);
};

const LiveExample = ({ name, scene = false, highlight, className }: ExampleProps) => {
  const example = useExample(name);

  if (!example) {
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;
  }

  const { code, component } = example;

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
          <Preview name={name} component={component} scene={scene} className={className} />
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
    name={`example/${props.name}`}
    className={cn('not-prose my-4', framedExamples[props.name] !== undefined && 'lg:-mx-10')}
    isReady={isExampleReady(props.name)}
  >
    <LiveExample {...props} />
  </Sleeping>
);
