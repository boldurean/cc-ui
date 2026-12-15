import { type ComponentType, createElement, type SyntheticEvent, use } from 'react';
import { CodePanel } from '@/components/docs/kit/code-block';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { framedExamples, previewClasses } from '@/components/docs/kit/preview-widths';
import {
  loadExampleComponent,
  loadExampleSource,
  toInstallCode,
} from '@/components/docs/kit/sources';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';
import { cn } from 'cn';

// A scene sets its own width, so its preview fills the panel and the scene stands in the middle.
const sceneClass =
  '**:data-[slot=preview]:flex **:data-[slot=preview]:w-full **:data-[slot=preview]:justify-center';

// A scene may lose a row or a whole part when people use it. From the first press on, the panel
// keeps its height and the scene its place, so neither the page below nor the scene itself jumps.
const holdStill = ({ currentTarget: panel }: SyntheticEvent<HTMLElement>) => {
  const scene = panel.firstElementChild;
  if (!scene || panel.style.minHeight !== '') return;

  const { top } = panel.getBoundingClientRect();
  const offset = scene.getBoundingClientRect().top - top - panel.clientTop;
  Object.assign(panel.style, {
    minHeight: `${panel.offsetHeight}px`,
    paddingTop: `${offset}px`,
    alignItems: 'flex-start',
  });
};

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
  if (height !== undefined)
    return (
      <FramePanel className="overflow-hidden p-0">
        {/* Our own page, same origin: it needs scripts and the cookies for theme and sidebar,
            and a sandbox allowing both protects nothing. */}
        {/* oxlint-disable-next-line react/iframe-missing-sandbox */}
        <iframe
          title={`${name} example`}
          src={`/examples/${name}`}
          loading="lazy"
          className="block w-full"
          style={{ height }}
        />
      </FramePanel>
    );

  return (
    <FramePanel
      className={cn(
        'flex min-h-48 items-center justify-center p-8 font-sans text-foreground max-sm:px-6',
        scene ? sceneClass : previewClasses[name],
        className
      )}
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      <div data-slot="preview">{createElement(component)}</div>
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

export const Example = ({ name, scene = false, highlight, className }: ExampleProps) => {
  const Component = use(loadExampleComponent(name));
  const code = use(loadExampleSource(name));

  if (!Component || code === undefined) {
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;
  }

  return (
    // A whole-window example is a wide figure: it reaches 40 px into the margins on each side, so
    // its window passes 800 px, where the sidebar's useMediaQuery stops calling it a phone, and a
    // sidebar inside shows as on a desktop.
    <Frame className={cn('not-prose my-4', framedExamples[name] !== undefined && 'lg:-mx-10')}>
      <Tabs defaultValue="preview" className="gap-1">
        {/* The row sits 4 px in from the frame padding: the track is then 8 px from the 18 px corner
            and its own 10 px radius nests exactly (outer = inner + gap). */}
        <div className="flex items-center justify-between p-1">
          <TabsList size="sm" aria-label="Example view">
            <TabsTab value="preview">Preview</TabsTab>
            <TabsTab value="code">Code</TabsTab>
          </TabsList>
          <span className="flex items-center gap-1">
            <span className="font-mono text-xs leading-4 text-muted-foreground">{name}</span>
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
