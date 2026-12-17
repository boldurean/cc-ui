import { useHydrated } from '@tanstack/react-router';
import { type ComponentType, createElement, use } from 'react';
import { CodePanel } from '@/components/docs/kit/code-block';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { holdStill, sceneClass } from '@/components/docs/kit/hold-still';
import { framedExamples, previewClasses } from '@/components/docs/kit/preview-widths';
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

// A preview is the example on our FramePanel, or, for an example that needs a whole window,
// an iframe of its own page.
const Preview = ({ name, component, scene, className }: PreviewProps) => {
  const height = framedExamples[name];
  const isHydrated = useHydrated();
  if (height !== undefined)
    return (
      <FramePanel className="overflow-hidden p-0">
        {/* Our own page, same origin: it needs scripts and the cookies for theme and sidebar,
            and a sandbox allowing both protects nothing. */}
        {/* A sleeping example is drawn anew when it wakes up, and a window would load twice. */}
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
        scene ? sceneClass : previewClasses[name],
        className
      )}
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      {/* Never wider than the panel, so an example that gives way on a phone can do so. */}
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

// A bare example, for a Do or Don't panel: the component alone, without the frame and tabs.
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
        {/* The row sits 4 px in from the frame padding: the track is then 8 px from the 18 px corner
            and its own 10 px radius nests exactly (outer = inner + gap). */}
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

// A whole-window example is a wide figure: it reaches 40 px into the margins on each side, so its
// window passes 800 px, where the sidebar's useMediaQuery stops calling it a phone, and a sidebar
// inside shows as on a desktop.
export const Example = (props: ExampleProps) => (
  <Sleeping
    className={cn('not-prose my-4', framedExamples[props.name] !== undefined && 'lg:-mx-10')}
  >
    <LiveExample {...props} />
  </Sleeping>
);
