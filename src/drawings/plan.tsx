import {
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { cn } from 'cn';
import { shortNumbers, type Spot } from '@/drawings/geometry';
import { useMediaQuery } from '@/registry/default/hooks/use-media-query';

const roles = {
  form: { strokeOpacity: 1 },
  detail: { strokeOpacity: 0.36 },
  guide: { strokeOpacity: 0.16 },
  hatch: { strokeOpacity: 0.2 },
  axis: { strokeOpacity: 0.3, strokeDasharray: '8 3 1 3' },
  hidden: { strokeOpacity: 0.36, strokeDasharray: '3 5' },
  transfer: { strokeOpacity: 0.5, strokeDasharray: '4 6' },
};

type InkProps = { d: string; as?: keyof typeof roles; opacity?: number; clip?: string };

export const Ink = ({ d, as = 'form', opacity = 1, clip }: InkProps) => (
  <path
    d={shortNumbers(d)}
    opacity={opacity}
    clipPath={clip && `url(#${clip})`}
    stroke="currentColor"
    vectorEffect="non-scaling-stroke"
    {...roles[as]}
  />
);

export const Drawn = ({ d, share, opacity }: { d: string; share: number; opacity?: number }) => (
  <path
    d={shortNumbers(d)}
    opacity={opacity}
    pathLength={1}
    stroke="currentColor"
    strokeDasharray={`${share} 2`}
  />
);

export const Tint = ({ d, opacity = 1 }: { d: string; opacity?: number }) => (
  <path d={shortNumbers(d)} fill="currentColor" fillOpacity={0.055 * opacity} />
);

export const Solid = ({ d }: { d: string }) => (
  <path
    d={shortNumbers(d)}
    className="fill-background"
    stroke="currentColor"
    vectorEffect="non-scaling-stroke"
  />
);

export const Joint = ({ x, y, r = 3.5 }: Spot & { r?: number }) => (
  <circle
    cx={x}
    cy={y}
    r={r}
    className="fill-background"
    stroke="currentColor"
    vectorEffect="non-scaling-stroke"
  />
);

export const Dot = ({ x, y, r = 1.75 }: Spot & { r?: number }) => (
  <circle cx={x} cy={y} r={r} fill="currentColor" />
);

export const Clip = ({ id, d }: { id: string; d: string }) => (
  <clipPath id={id}>
    <path clipRule="evenodd" d={shortNumbers(d)} />
  </clipPath>
);

const WithoutWords = createContext(false);

export const Words = ({ children }: { children: ReactNode }) =>
  use(WithoutWords) ? null : children;

type LabelProps = Spot & {
  anchor?: 'start' | 'middle' | 'end';
  quiet?: boolean;
  note?: boolean;
  opacity?: number;
  children: ReactNode;
};

const letter = 5.2;
const shiftOf = { start: 0, middle: 0.5, end: 1 };

const WordsAsLine = ({ x, y, anchor = 'middle', opacity, children }: LabelProps) => {
  const width = typeof children === 'string' ? children.length * letter : 0;
  if (width === 0) return null;
  return <Ink as="detail" d={`M${x - width * shiftOf[anchor]} ${y}h${width}`} opacity={opacity} />;
};

export const Label = (props: LabelProps) => {
  const { x, y, anchor = 'middle', quiet, note, opacity = 1, children } = props;
  if (use(WithoutWords)) return quiet || note ? null : <WordsAsLine {...props} />;
  return (
    <text
      x={x}
      y={y + 4}
      fontSize="11.5"
      textAnchor={anchor}
      fill="currentColor"
      fillOpacity={(quiet ? 0.55 : 0.8) * opacity}
    >
      {children}
    </text>
  );
};

type SpanProps = { from: number; to: number; at: number; foot: number; children: string };

const slash = (x: number, y: number) => `M${x - 4} ${y + 4}l8 -8`;

export const Span = ({ from, to, at, foot, children }: SpanProps) => {
  const middle = (from + to) / 2;
  const room = children.length * 3.1 + 7;
  const end = at + (foot > at ? -5 : 5);
  if (use(WithoutWords)) return null;
  return (
    <>
      <Ink as="guide" d={`M${from} ${foot}V${end}M${to} ${foot}V${end}`} />
      <Ink
        as="detail"
        d={`M${from} ${at}H${middle - room}M${middle + room} ${at}H${to}${slash(from, at)}${slash(to, at)}`}
      />
      <Label quiet x={middle} y={at}>
        {children}
      </Label>
    </>
  );
};

const useSeen = (element: RefObject<Element | null>) => {
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    if (!element.current) return undefined;
    const watcher = new IntersectionObserver((entries) =>
      setIsSeen(entries.at(-1)?.isIntersecting === true)
    );
    watcher.observe(element.current);
    return () => watcher.disconnect();
  }, [element]);

  return isSeen;
};

const useClock = (element: RefObject<Element | null>, loop: number, still: number) => {
  const [time, setTime] = useState(still);
  const frame = useRef(0);
  const isCalm = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isRunning = useSeen(element) && !isCalm;

  useEffect(() => {
    if (!isRunning) return undefined;
    const start = performance.now() - still * 1000;
    const tick = (now: number) => {
      setTime(((now - start) / 1000) % loop);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [isRunning, loop, still]);

  return isCalm ? still : time;
};

type Area = { x: number; y: number; width: number; height: number };
type SheetProps = {
  area: Area;
  element?: RefObject<SVGSVGElement | null>;
  className?: string;
  children: ReactNode;
};

const Sheet = ({ area: { x, y, width, height }, element, className, children }: SheetProps) => (
  <svg
    ref={element}
    aria-hidden="true"
    viewBox={`${x - 0.5} ${y - 0.5} ${width} ${height}`}
    fill="none"
    className={cn('h-auto w-full font-sans text-foreground', className)}
  >
    {children}
  </svg>
);

const wholeSheet = { x: 0, y: 0, width: 480, height: 256 };

type Spec = {
  loop: number;
  still: number;
  compact: Area;
  draw: (time: number, id: string) => ReactNode;
};

export const makePlan = ({ loop, still, compact, draw }: Spec) => {
  const Moving = ({ area, className }: Pick<SheetProps, 'area' | 'className'>) => {
    const element = useRef<SVGSVGElement>(null);
    const time = useClock(element, loop, still);
    const id = useId();
    return (
      <Sheet area={area} element={element} className={className}>
        {draw(time, id)}
      </Sheet>
    );
  };

  const Hero = () => <Moving area={wholeSheet} className="overflow-visible" />;

  const Compact = () => (
    <WithoutWords value>
      <Moving area={compact} />
    </WithoutWords>
  );

  const Still = () => {
    const id = useId();
    return (
      <WithoutWords value>
        <Sheet area={compact} className="h-full">
          {draw(still, id)}
        </Sheet>
      </WithoutWords>
    );
  };

  return { Hero, Compact, Still };
};
