import { getRouteApi } from '@tanstack/react-router';
import {
  Children,
  createElement,
  isValidElement,
  type MouseEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { CodePanel } from '@/components/docs/kit/code-block';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { all, Group, type GroupProps, Groups } from '@/components/docs/kit/groups';
import { holdStill } from '@/components/docs/kit/hold-still';
import { PartLinks } from '@/components/docs/kit/pattern-links';
import { Pulled } from '@/components/docs/kit/pulled';
import { Sleeping, whenNear } from '@/components/docs/kit/sleeping';
import { isExampleReady, toInstallCode, useExample } from '@/components/docs/kit/sources';
import { Toc } from '@/components/docs/page';
import { headingOf, sceneGroups, textOf } from '@/components/docs/toc-groups';
import { enterScene, type Spot } from '@/lib/shared';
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
import { cn } from 'cn';

const gridClass = 'grid grid-cols-1 gap-x-6 gap-y-10 @min-[56.5rem]:grid-cols-2';

export const Task = ({ children, ...words }: GroupProps) => (
  <Group {...words}>
    <div className={gridClass}>{children}</div>
  </Group>
);

const titlesIn = (children: ReactNode) =>
  Children.toArray(children)
    .filter(isValidElement<Partial<GroupProps>>)
    .flatMap(({ props }) => props.title ?? []);

const besideTheScenes =
  'absolute inset-y-0 start-full hidden w-55 ps-10 @min-[85rem]/page:block @min-[90rem]/page:w-65';

export const Scenes = ({ children }: { children: ReactNode }) => {
  const [picked, setPicked] = useState(all);
  const tasks = titlesIn(children);
  const groups = sceneGroups(children);
  const shown = groups.filter(({ label }) => picked === all || picked === label);

  return (
    <div className="relative">
      {tasks.length === 0 ? (
        <div className="@container">
          <h2 className="sr-only">Scenes</h2>
          <div className={gridClass}>{children}</div>
        </div>
      ) : (
        <Groups label="Show scenes for" onPick={setPicked} picked={picked} titles={tasks}>
          {children}
        </Groups>
      )}
      <Toc className={besideTheScenes} groups={shown} toc={groups.flatMap(({ items }) => items)} />
    </div>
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

const Stage = ({ name }: { name: string }) => {
  const scene = useExample(name);
  if (!scene) return <p className="text-sm text-destructive-foreground">Unknown scene: {name}</p>;

  return (
    <div
      className="flex min-w-0 text-foreground *:data-[slot=preview]:flex *:data-[slot=preview]:w-full *:data-[slot=preview]:min-w-0"
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      <div data-slot="preview">{createElement(scene.component)}</div>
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
  'image-viewer': {
    height: 'h-88 max-sm:h-120',
    frame: 'left-1/2 -translate-x-1/2 sm:[--shrink:0.72]',
  },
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

const spotIn = (frame: HTMLIFrameElement, { clientX, clientY }: MouseEvent): Spot => {
  const { left, top, width } = frame.getBoundingClientRect();
  const scale = frame.offsetWidth / width;
  return { x: (clientX - left) * scale, y: (clientY - top) * scale };
};

type WindowProps = {
  name: string;
  title: string;
  wide: boolean;
  awake: boolean;
  frame: RefObject<HTMLIFrameElement | null>;
  onPoint: () => void;
  onLeave: () => void;
  onPress: (spot: Spot) => void;
};

const OpenedWindow = (props: WindowProps) => {
  const { name, title, wide, awake, frame, onPoint, onLeave, onPress } = props;
  const stage = useRef<HTMLDivElement>(null);
  const near = useNear(stage);
  const { theme } = rootApi.useLoaderData();
  const { height, frame: frameClass } = windows[name.replace(/-\d+$/, '')] ?? dialogWindow;

  return (
    <div
      ref={stage}
      role="presentation"
      className={cn(
        'relative cursor-pointer overflow-clip rounded-2xl bg-canvas text-foreground',
        height
      )}
      onPointerEnter={({ pointerType }) => pointerType === 'mouse' && onPoint()}
      onPointerLeave={onLeave}
      onClick={(event) => frame.current && onPress(spotIn(frame.current, event))}
    >
      {near ? (
        // oxlint-disable-next-line react/iframe-missing-sandbox
        <iframe
          key={theme}
          ref={frame}
          title={title}
          src={`/examples/${name}?open=true`}
          inert={!awake}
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
type Look = (props: CardProps) => ReactNode;

const SceneCard = ({ id, title, actions, stage }: CardProps) => (
  <>
    {stage}
    <div className="flex items-center gap-1">
      <h3 id={`${id}-name`} className="min-w-0 text-sm font-medium text-foreground">
        {title}
      </h3>
      <div className="flex shrink-0">{actions}</div>
    </div>
  </>
);

type OpenedProps = Omit<CardProps, 'stage'> & { name: string; wide: boolean; look: Look };

const OpenedScene = ({ name, title, wide, actions, look: Card, ...card }: OpenedProps) => {
  const frame = useRef<HTMLIFrameElement>(null);
  const [awake, setAwake] = useState(false);
  const wake = () => flushSync(() => setAwake(true));
  const rest = () => setAwake(document.activeElement === frame.current);
  const enter = (detail?: Spot) => {
    wake();
    frame.current?.contentWindow?.focus();
    frame.current?.contentWindow?.dispatchEvent(new CustomEvent(enterScene, { detail }));
  };

  return (
    <Card
      {...card}
      title={title}
      stage={
        <OpenedWindow
          name={name}
          title={textOf(title)}
          wide={wide}
          awake={awake}
          frame={frame}
          onPoint={wake}
          onLeave={rest}
          onPress={enter}
        />
      }
      actions={
        <>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground"
            onClick={() => enter()}
          >
            Try it<span className="sr-only">: {title}</span>
          </Button>
          {actions}
        </>
      }
    />
  );
};

type SceneProps = {
  name: string;
  wide?: boolean;
  opened?: boolean;
  pulled?: boolean;
  children: ReactNode;
};

const LiveScene = ({
  name,
  wide = false,
  opened = false,
  pulled = false,
  look: Card = SceneCard,
  children,
}: SceneProps & { look?: Look }) => {
  const code = useExample(name)?.code ?? '';
  const { id, children: title } = headingOf(children);
  const about = Children.toArray(children).filter(isValidElement).slice(1);
  const stage = <Stage name={name} />;
  const card = {
    id,
    title,
    actions: <SceneCode name={name} title={title} about={about} code={toInstallCode(code)} />,
  };

  return opened ? (
    <OpenedScene {...card} name={name} wide={wide} look={Card} />
  ) : (
    <Card {...card} stage={pulled ? <Pulled>{stage}</Pulled> : stage} />
  );
};

export const Scene = (props: SceneProps) => {
  const { id } = headingOf(props.children);

  return (
    <article
      id={id}
      aria-labelledby={`${id}-name`}
      className={cn('min-w-0 scroll-mt-6', props.wide && '@min-[56.5rem]:col-span-2')}
    >
      <Sleeping
        name={`scene/${props.name}`}
        className="flex min-w-0 flex-col gap-1.5"
        isReady={isExampleReady(props.name)}
      >
        <LiveScene {...props} />
      </Sleeping>
    </article>
  );
};

const CaseCard = ({ actions, stage }: CardProps) => (
  <>
    {stage}
    <div className="flex">{actions}</div>
  </>
);

type CaseProps = {
  when: string;
  uses: readonly string[];
  scene: string;
  opened?: boolean;
  children: ReactNode;
};

export const Case = ({ when, uses, scene, opened, children }: CaseProps) => (
  <section
    aria-labelledby={headingOf(children).id}
    className="@container border-t py-6 first:border-t-0 first:pt-0"
  >
    <div className="grid gap-x-7 gap-y-5 @min-[42rem]:grid-cols-[15rem_minmax(0,1fr)]">
      <div className="flex flex-col items-start gap-1.5 [&_:is(h2,p)]:m-0">
        <p>{when}</p>
        {children}
        <PartLinks parts={uses} className="pt-1 text-sm leading-5" />
      </div>
      <Sleeping
        name={`scene/${scene}`}
        className="flex min-w-0 flex-col gap-1.5"
        isReady={isExampleReady(scene)}
      >
        <LiveScene name={scene} opened={opened} look={CaseCard}>
          {children}
        </LiveScene>
      </Sleeping>
    </div>
  </section>
);
