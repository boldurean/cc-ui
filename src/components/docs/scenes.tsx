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

// Two columns where a scene still has room to breathe, one below that. A window of 1280 px with
// a scroll bar just makes it, and a table of four columns still fits into its half.
const gridClass = 'grid grid-cols-1 gap-x-6 gap-y-8 @min-[56.5rem]:grid-cols-2';

const all = 'All';
const PickedTask = createContext(all);

type TaskProps = { title: string; about: string; children: ReactNode };

/** Scenes of one job, such as Decide or Compare. */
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

// One is always on, so a press on the one that is on changes nothing.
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

// A task is known by its title. Comparing the component itself fails after a hot reload, when the
// page still holds the one from before, and then the groups fall into the columns of the scenes.
const titlesIn = (children: ReactNode) =>
  Children.toArray(children)
    .filter(isValidElement<Partial<TaskProps>>)
    .flatMap(({ props }) => props.title ?? []);

/** Every scene of a component. With tasks around them, people can keep the ones for one job. */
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

// The window is drawn at 90%, so a dialog keeps some of its page around it. A dialog and a sheet
// change their layout below 640 px, so on a desktop their window is at least that wide, and what
// does not fit is only empty ground at the side. A scene that takes a whole row has no ground to
// lose, so next to an open menu on a small laptop it shrinks a little more.
const wideWindow = '@max-[36.5rem]:sm:[--shrink:0.78]';
const atLeastDesktop = 'sm:w-[max(calc(100%/var(--shrink)),calc(40rem+1px))]';
const centered = `left-1/2 -translate-x-1/2 ${atLeastDesktop}`;
const windows: Partial<Record<string, { height: string; frame: string }>> = {
  'alert-dialog': { height: 'h-100', frame: centered },
  sheet: { height: 'h-130', frame: `right-0 origin-right ${atLeastDesktop}` },
  // A drawer is for phones and takes the width there is.
  drawer: { height: 'h-120', frame: 'left-1/2 -translate-x-1/2' },
};
const dialogWindow = { height: 'h-120', frame: centered };

// Every window is a page that loads, so it loads when people are about to reach it. The browser's
// own lazy loading starts thousands of pixels earlier, which is the whole page here.
const useNear = (element: RefObject<HTMLElement | null>) => {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!element.current) return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.some(({ isIntersecting }) => isIntersecting) && setNear(true),
      { rootMargin: '500px' }
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [element]);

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

// A dialog holds the focus and the scrolling of its page. In a window of its own it can do that
// and the scenes around it stay free. Until people press it, the window is only a picture.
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
      {/* Our own page, same origin: it needs scripts and the cookie for the theme, and a sandbox
          allowing both protects nothing. A new theme loads it again. */}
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
  wide: boolean;
  actions: ReactNode;
  stage: ReactNode;
};

const Card = ({ id, title, wide, actions, stage }: CardProps) => (
  <article
    id={id}
    aria-labelledby={`${id}-name`}
    className={cn('flex min-w-0 scroll-mt-6 flex-col gap-1.5', wide && '@min-[56.5rem]:col-span-2')}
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
}: Omit<CardProps, 'stage'> & { name: string }) => {
  const [presses, setPresses] = useState(0);
  const press = () => setPresses((count) => count + 1);

  return (
    <Card
      {...card}
      title={title}
      wide={wide}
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

/** One live scene with its name. The heading and the text come from the page, the text stands next
 *  to the code it is about. A wide scene takes the whole row, an opened one shows its dialog. */
export const Scene = ({ name, wide = false, opened = false, children }: SceneProps) => {
  const code = use(loadExampleSource(name)) ?? '';
  const [heading, ...about] = Children.toArray(children).filter(isValidElement<HeadingProps>);
  const { id, children: title } = heading?.props ?? {};
  const card = {
    id,
    title,
    wide,
    actions: <SceneCode name={name} title={title} about={about} code={toInstallCode(code)} />,
  };

  return opened ? (
    <OpenedScene {...card} name={name} />
  ) : (
    <Card {...card} stage={<Stage name={name} />} />
  );
};
