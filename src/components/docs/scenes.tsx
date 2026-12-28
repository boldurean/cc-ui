import { getRouteApi } from '@tanstack/react-router';
import {
  Children,
  createContext,
  createElement,
  isValidElement,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { CodePanel } from '@/components/docs/kit/code-block';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { holdStill, sceneClass } from '@/components/docs/kit/hold-still';
import { Sleeping, whenNear } from '@/components/docs/kit/sleeping';
import {
  loadExampleComponent,
  loadExampleSource,
  toInstallCode,
} from '@/components/docs/kit/sources';
import { textOf } from '@/components/docs/toc-groups';
import { enterScene } from '@/lib/shared';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { cn } from 'cn';

const gridClass = 'grid grid-cols-1 gap-x-6 gap-y-8 @min-[56.5rem]:grid-cols-2';

const all = 'All';
const PickedTask = createContext(all);

type TaskProps = { title: string; about: string; children: ReactNode };

export const Task = ({ title, about, children }: TaskProps) => {
  const picked = use(PickedTask);
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      hidden={picked !== all && picked !== title}
      className="flex flex-col gap-4 [&[hidden]]:hidden"
    >
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h2 id={headingId} className="text-[22px] leading-7 font-semibold text-foreground">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">{about}</p>
      </div>
      <div className={gridClass}>{children}</div>
    </section>
  );
};

type TaskFilterProps = { tasks: readonly string[]; picked: string; onPick: (task: string) => void };

const TaskFilter = ({ tasks, picked, onPick }: TaskFilterProps) => (
  <ToggleGroup
    aria-label="Show scenes for"
    className="flex-wrap gap-2"
    value={[picked]}
    onValueChange={(value) => onPick(value.at(0) ?? picked)}
  >
    {[all, ...tasks].map((task) => (
      <ToggleGroupItem
        key={task}
        value={task}
        className="border-input px-3 data-pressed:border-primary data-pressed:bg-primary/4 data-pressed:text-docs-ink dark:data-pressed:border-docs-ink dark:data-pressed:bg-docs-ink/8"
      >
        {task}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
);

const titlesIn = (children: ReactNode) =>
  Children.toArray(children)
    .filter(isValidElement<Partial<TaskProps>>)
    .flatMap(({ props }) => props.title ?? []);

export const Scenes = ({ children }: { children: ReactNode }) => {
  const [picked, setPicked] = useState(all);
  const tasks = titlesIn(children);

  if (tasks.length === 0)
    return (
      <div className="@container">
        <h2 className="sr-only">Scenes</h2>
        <div className={gridClass}>{children}</div>
      </div>
    );

  return (
    <PickedTask value={picked}>
      <div className="@container flex flex-col gap-10">
        <TaskFilter tasks={tasks} picked={picked} onPick={setPicked} />
        {children}
      </div>
    </PickedTask>
  );
};

type CodeProps = { name: string; title: ReactNode; about: ReactNode; code: string };

const SceneCode = ({ name, title, about, code }: CodeProps) => (
  <Dialog>
    <DialogTrigger render={<Button variant="ghost" size="sm" className="text-muted-foreground" />}>
      Code<span className="sr-only"> of {title}</span>
    </DialogTrigger>
    <DialogPopup className="sm:max-w-3xl">
      <DialogHeader className="pe-14">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription render={<div />}>{about}</DialogDescription>
      </DialogHeader>
      <DialogPanel className="flex flex-col gap-1 text-foreground">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs leading-4 text-muted-foreground">{name}.tsx</span>
          <CopyButton value={code.trimEnd()} />
        </div>
        <CodePanel code={code} foldAfter={Number.POSITIVE_INFINITY} />
      </DialogPanel>
    </DialogPopup>
  </Dialog>
);

const stageClass = 'min-w-0 flex-1 rounded-2xl border bg-background text-foreground';

const Stage = ({ name }: { name: string }) => {
  const Component = use(loadExampleComponent(name));
  if (!Component)
    return <p className="text-sm text-destructive-foreground">Unknown scene: {name}</p>;

  return (
    <div
      className={cn(
        stageClass,
        'flex min-h-60 items-center justify-center p-4 max-sm:p-3',
        sceneClass
      )}
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      <div data-slot="preview">{createElement(Component)}</div>
    </div>
  );
};

const wideWindow = '@max-[36.5rem]:sm:[--shrink:0.78] @max-[30rem]:sm:[--shrink:0.7]';
const atLeastDesktop = 'sm:w-[max(calc(100%/var(--shrink)),calc(40rem+1px))]';
const centered = `left-1/2 -translate-x-1/2 ${atLeastDesktop}`;
const windows: Partial<Record<string, { height: string; frame: string }>> = {
  'alert-dialog': { height: 'h-100', frame: centered },
  sheet: { height: 'h-130', frame: `right-0 origin-right ${atLeastDesktop}` },
  drawer: { height: 'h-120', frame: 'left-1/2 -translate-x-1/2' },
  'image-viewer': { height: 'h-88 max-sm:h-120', frame: `${centered} sm:[--shrink:0.72]` },
};
const dialogWindow = { height: 'h-120', frame: centered };

const useNear = (element: RefObject<HTMLElement | null>) => {
  const [near, setNear] = useState(false);

  useEffect(
    () => (element.current ? whenNear(element.current, () => setNear(true)) : undefined),
    [element]
  );

  return near;
};

const rootApi = getRouteApi('__root__');

type WindowProps = {
  name: string;
  title: string;
  wide: boolean;
  presses: number;
  onPress: () => void;
};

const OpenedWindow = ({ name, title, wide, presses, onPress }: WindowProps) => {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const near = useNear(stage);
  const { theme } = rootApi.useLoaderData();
  const { height, frame: frameClass } = windows[name.replace(/-\d+$/, '')] ?? dialogWindow;

  useEffect(() => {
    if (presses > 0) frame.current?.contentWindow?.dispatchEvent(new Event(enterScene));
  }, [presses]);

  return (
    <div
      ref={stage}
      className={cn(
        stageClass,
        'relative flex-none cursor-pointer overflow-hidden bg-canvas',
        height
      )}
      onPointerDown={onPress}
    >
      {near ? (
        // oxlint-disable-next-line react/iframe-missing-sandbox
        <iframe
          key={theme}
          ref={frame}
          title={title}
          src={`/examples/${name}?open=true`}
          inert={presses === 0}
          className={cn(
            'absolute top-1/2 h-[calc(100%/var(--shrink))] w-[calc(100%/var(--shrink))] -translate-y-1/2 scale-(--shrink) [--shrink:0.9]',
            wide && wideWindow,
            frameClass
          )}
        />
      ) : null}
    </div>
  );
};

type CardProps = {
  id?: string;
  title: ReactNode;
  actions: ReactNode;
  stage: ReactNode;
};

const Card = ({ id, title, actions, stage }: CardProps) => (
  <article
    id={id}
    aria-labelledby={`${id}-name`}
    className="flex min-w-0 flex-1 scroll-mt-6 flex-col gap-1.5"
  >
    {stage}
    <div className="flex items-center justify-between gap-4 ps-1">
      <h3 id={`${id}-name`} className="min-w-0 text-sm font-medium text-foreground">
        {title}
      </h3>
      <div className="flex shrink-0">{actions}</div>
    </div>
  </article>
);

const OpenedScene = ({
  name,
  title,
  wide,
  actions,
  ...card
}: Omit<CardProps, 'stage'> & { name: string; wide: boolean }) => {
  const [presses, setPresses] = useState(0);
  const press = () => setPresses((count) => count + 1);

  return (
    <Card
      {...card}
      title={title}
      stage={
        <OpenedWindow
          name={name}
          title={textOf(title)}
          wide={wide}
          presses={presses}
          onPress={press}
        />
      }
      actions={
        <>
          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={press}>
            Try it<span className="sr-only">: {title}</span>
          </Button>
          {actions}
        </>
      }
    />
  );
};

type HeadingProps = { id?: string; children?: ReactNode };
type SceneProps = { name: string; wide?: boolean; opened?: boolean; children: ReactNode };

const LiveScene = ({ name, wide = false, opened = false, children }: SceneProps) => {
  const code = use(loadExampleSource(name)) ?? '';
  const [heading, ...about] = Children.toArray(children).filter(isValidElement<HeadingProps>);
  const { id, children: title } = heading?.props ?? {};
  const card = {
    id,
    title,
    actions: <SceneCode name={name} title={title} about={about} code={toInstallCode(code)} />,
  };

  return opened ? (
    <OpenedScene {...card} name={name} wide={wide} />
  ) : (
    <Card {...card} stage={<Stage name={name} />} />
  );
};

export const Scene = (props: SceneProps) => (
  <Sleeping className={cn('flex min-w-0 flex-col', props.wide && '@min-[56.5rem]:col-span-2')}>
    <LiveScene {...props} />
  </Sleeping>
);
