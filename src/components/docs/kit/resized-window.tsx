import { animate, motionValue, useReducedMotion } from 'motion/react';
import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { whenNear } from '@/components/docs/kit/sleeping';
import { breakpoints } from '@/registry/default/hooks/use-media-query';
import { FramePanel } from '@/registry/default/ui/frame';
import { cn } from 'cn';

const narrowest = 360;
const widest = 1600;
const resting = 1100;
const stageHeight = 148;
const remInPx = 16;

const glide = { duration: 4.4, ease: 'easeInOut' as const, times: [0, 0.45, 0.55, 1] };
const glideWidths = [1440, 390, 390, resting];

const within = (width: number) => Math.round(Math.min(Math.max(width, narrowest), widest));
const shareOf = (width: number) => `${(width / widest) * 100}%`;

const marks = (['sm', 'md', 'lg', 'xl', '2xl'] as const).map((name) => ({
  name,
  width: breakpoints[name] * remInPx,
}));

const keys: Record<string, (width: number, step: number) => number> = {
  ArrowLeft: (width, step) => width - step,
  ArrowRight: (width, step) => width + step,
  End: () => widest,
  Home: () => narrowest,
};

const useRoom = () => {
  const [room, setRoom] = useState(0);
  const measure = useCallback((element: HTMLElement | null) => {
    if (element === null) return undefined;
    const observer = new ResizeObserver(() => setRoom(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { measure, room };
};

const useGlide = (isReady: boolean, setWidth: (width: number) => void) => {
  const window = useRef<HTMLDivElement>(null);
  const stop = useRef<() => void>(undefined);
  const isCalm = useReducedMotion() === true;

  useEffect(() => {
    if (window.current === null || isCalm || !isReady) return undefined;
    const forget = whenNear(
      window.current,
      () => {
        const width = motionValue(resting);
        width.on('change', setWidth);
        const run = animate(width, glideWidths, glide);
        stop.current = () => run.stop();
      },
      '-10% 0px'
    );
    return () => {
      forget();
      stop.current?.();
    };
  }, [isCalm, isReady, setWidth]);

  return { stop: () => stop.current?.(), window };
};

const lookAt = (scale: number) => `
html { zoom: ${1 / scale}; height: 100%; overflow: hidden; scrollbar-gutter: auto; }
body { display: grid; place-items: center; height: 100%; min-height: 0; background: var(--background); }
`;

type ScreenProps = {
  name: string;
  width: number;
  scale: number;
  isLoaded: boolean;
  onLoad: () => void;
};

const Screen = ({ name, width, scale, isLoaded, onLoad }: ScreenProps) => {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const page = frame.current?.contentDocument;
    if (!isLoaded || !page) return undefined;
    const look = page.createElement('style');
    look.textContent = lookAt(scale);
    page.head.appendChild(look);
    return () => {
      look.remove();
    };
  }, [isLoaded, scale]);

  return (
    // oxlint-disable-next-line react/iframe-missing-sandbox
    <iframe
      className={cn('block origin-top-left transition-opacity', !isLoaded && 'opacity-0')}
      onLoad={onLoad}
      ref={frame}
      src={`/examples/${name}`}
      style={{ height: stageHeight / scale, transform: `scale(${scale})`, width }}
      tabIndex={-1}
      title={`${name} example`}
    />
  );
};

type HandleProps = { width: number; scale: number; onMove: (width: number) => void };

const Handle = ({ width, scale, onMove }: HandleProps) => {
  const start = useRef({ width: 0, x: 0 });

  const handleDown = (event: PointerEvent<HTMLElement>) => {
    event.preventDefault();
    event.currentTarget.focus({ focusVisible: false, preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { width, x: event.clientX };
    onMove(width);
  };
  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    onMove(start.current.width + (event.clientX - start.current.x) / scale);
  };
  const handleKey = (event: KeyboardEvent) => {
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onMove(next(width, event.shiftKey ? 128 : 32));
  };

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <hr
      aria-label="Width of the window"
      aria-orientation="vertical"
      aria-valuemax={widest}
      aria-valuemin={narrowest}
      aria-valuenow={width}
      aria-valuetext={`${width} px`}
      className="absolute inset-y-0 start-full m-0 flex h-auto w-5 cursor-col-resize touch-none select-none items-center justify-center border-0 outline-none before:h-9 before:w-1.5 before:rounded-full before:bg-foreground/24 before:transition-[height,background-color] before:duration-150 hover:before:bg-foreground/48 focus-visible:before:outline-2 focus-visible:before:outline-offset-2 focus-visible:before:outline-ring active:before:h-12 active:before:bg-foreground motion-reduce:before:transition-none pointer-coarse:w-8"
      onKeyDown={handleKey}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
    />
  );
};

const Ruler = ({ width }: { width: number }) => (
  <div aria-hidden="true" className="relative mt-3 h-9 border-t">
    <span className="absolute -top-px h-px bg-foreground" style={{ width: shareOf(width) }} />
    {marks.map((mark) => (
      <span
        className={cn(
          'absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 text-xs leading-4 transition-colors duration-150',
          width >= mark.width ? 'font-medium text-foreground' : 'text-muted-foreground'
        )}
        key={mark.name}
        style={{ insetInlineStart: shareOf(mark.width) }}
      >
        <span className="h-1.5 w-px bg-current" />
        {mark.name}
      </span>
    ))}
  </div>
);

export const ResizedWindow = ({ name }: { name: string }) => {
  const [width, setWidth] = useState(resting);
  const { measure, room } = useRoom();
  const [isLoaded, setLoaded] = useState(false);
  const { stop, window } = useGlide(isLoaded, setWidth);
  const scale = room / widest;
  const shown = Math.round(width);

  const handleMove = (next: number) => {
    stop();
    setWidth(within(next));
  };

  return (
    <FramePanel className="bg-canvas p-5 pe-8 max-sm:p-3 max-sm:pe-8" ref={window}>
      <div ref={measure} dir="ltr">
        <div className="relative" style={{ width: shareOf(width) }}>
          <div className="overflow-hidden rounded-xl border bg-background shadow-sm/5">
            <p className="flex h-8 items-center justify-center border-b text-muted-foreground text-xs tabular-nums">
              {shown.toLocaleString('en')} px
            </p>
            <div className="overflow-hidden" style={{ height: stageHeight }}>
              {room > 0 && (
                <Screen
                  isLoaded={isLoaded}
                  name={name}
                  onLoad={() => setLoaded(true)}
                  scale={scale}
                  width={shown}
                />
              )}
            </div>
          </div>
          <Handle onMove={handleMove} scale={scale} width={shown} />
        </div>
        <Ruler width={shown} />
      </div>
    </FramePanel>
  );
};
