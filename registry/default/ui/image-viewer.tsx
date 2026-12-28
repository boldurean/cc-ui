'use client';

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleAlertIcon,
  DownloadIcon,
  ImageOffIcon,
  MinusIcon,
  PlusIcon,
} from 'lucide-react';
import type React from 'react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  doublePressZoom,
  formatNobodyShows,
  isLargest,
  isZoomed,
  largerStep,
  moveBy,
  partInView,
  percentOf,
  pinchBy,
  placeOf,
  type Point,
  type Room,
  smallerStep,
  type View,
  type Way,
  wayOfSwipe,
  wholePicture,
  zoomAround,
} from '@/registry/default/lib/image-view';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogFooter,
  DialogPopup,
  type DialogPrimitive,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Loader, useLoaderVisible } from '@/registry/default/ui/loader';
import { cn } from 'cn';

export type ImageViewerImage = {
  src: string;
  name: string;
  alt?: string;
  note?: string;
};

export const imageViewerWords = {
  cannotShow: (format: string) => `This browser cannot show ${format} photos`,
  checkConnection: 'Check your connection and try again.',
  download: 'Download',
  downloadToOpen: 'Download it to open it on your computer.',
  larger: 'Zoom in',
  loading: 'Loading the image',
  next: 'Next image',
  notLoaded: 'The image did not load',
  place: (number: number, count: number) => `${number} of ${count}`,
  previous: 'Previous image',
  smaller: 'Zoom out',
  tryAgain: 'Try again',
};

export type ImageViewerWords = typeof imageViewerWords;

type Status = 'loading' | 'ready' | 'failed';
type Change = (view: View, room: Room) => View;
type Shown = {
  src: string;
  status: Status;
  tries: number;
  view: View;
  room?: Room;
  isGliding: boolean;
};

const freshly = (src: string): Shown => ({
  isGliding: false,
  src,
  status: 'loading',
  tries: 0,
  view: wholePicture,
});

const center: Point = { x: 0, y: 0 };

const useShown = (src: string) => {
  const [state, setState] = useState(() => freshly(src));
  const stageRef = useRef<HTMLDivElement>(null);
  const pictureRef = useRef<HTMLImageElement>(null);
  const shown = state.src === src ? state : freshly(src);

  const update = useCallback(
    (change: (shown: Shown) => Partial<Shown>) =>
      setState((last) => {
        const now = last.src === src ? last : freshly(src);
        return { ...now, ...change(now) };
      }),
    [src]
  );

  const changeView = useCallback(
    (change: Change, isGliding = false) => {
      const { current: stage } = stageRef;
      const { current: picture } = pictureRef;
      if (stage === null || picture === null) return;
      const room = {
        picture: { height: picture.offsetHeight, width: picture.offsetWidth },
        stage: { height: stage.clientHeight, width: stage.clientWidth },
      };
      update(({ view }) => ({ isGliding, room, view: change(view, room) }));
    },
    [update]
  );

  const startOver = useCallback(() => setState(freshly(src)), [src]);

  return { ...shown, changeView, pictureRef, stageRef, startOver, update };
};

type ImageViewerContextValue = {
  images: readonly ImageViewerImage[];
  value: string;
  setValue: (src: string) => void;
  words: ImageViewerWords;
};

const ImageViewerContext = createContext<ImageViewerContextValue | null>(null);

const useImages = () => {
  const context = useContext(ImageViewerContext);
  if (context === null) throw new Error('The parts of an image viewer belong into ImageViewer.');
  return context;
};

type ShownContextValue = ReturnType<typeof useShown>;

const ShownContext = createContext<ShownContextValue | null>(null);

const useShownImage = () => {
  const context = useContext(ShownContext);
  if (context === null) throw new Error('The parts of an image viewer belong into ImageViewer.');
  return context;
};

export const useImageViewer = () => {
  const { images, value, setValue } = useImages();
  const place = placeOf(images, value);
  const { next, previous } = place;
  const turn = (way: Way) => {
    const target = way === 'next' ? next : previous;
    if (target !== undefined) setValue(target.src);
  };
  return { ...place, setValue, turn };
};

export type ImageViewerProps = Omit<DialogPrimitive.Root.Props, 'children'> & {
  images: readonly ImageViewerImage[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (src: string) => void;
  words?: Partial<ImageViewerWords>;
  children?: React.ReactNode;
};

export function ImageViewer({
  images,
  value: controlled,
  defaultValue,
  onValueChange,
  words,
  children,
  onOpenChangeComplete,
  ...props
}: ImageViewerProps): React.ReactElement {
  const [own, setOwn] = useState(defaultValue ?? images.at(0)?.src ?? '');
  const value = controlled ?? own;
  const shown = useShown(value);
  const { startOver } = shown;
  const context = useMemo(
    () => ({
      images,
      setValue: (src: string) => {
        setOwn(src);
        onValueChange?.(src);
      },
      value,
      words: { ...imageViewerWords, ...words },
    }),
    [images, onValueChange, value, words]
  );

  const handleOpenChangeComplete = (open: boolean) => {
    onOpenChangeComplete?.(open);
    if (!open) startOver();
  };

  return (
    <ImageViewerContext value={context}>
      <ShownContext value={shown}>
        <Dialog onOpenChangeComplete={handleOpenChangeComplete} {...props}>
          {children}
        </Dialog>
      </ShownContext>
    </ImageViewerContext>
  );
}

export function ImageViewerTrigger({
  value,
  onClick,
  className,
  ...props
}: DialogPrimitive.Trigger.Props & { value?: string }): React.ReactElement {
  const { setValue } = useImages();
  const handleClick: typeof onClick = (event) => {
    onClick?.(event);
    if (value !== undefined) setValue(value);
  };

  return (
    <DialogTrigger
      className={cn(
        props.render === undefined &&
          'cursor-zoom-in overflow-hidden rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
      data-slot="image-viewer-trigger"
      onClick={handleClick}
      {...props}
    />
  );
}

const typing = 'input, textarea, select, [contenteditable], [role=slider], [role=menu]';
const keyMove = 80;

const moves: Record<string, Point> = {
  ArrowDown: { x: 0, y: -keyMove },
  ArrowLeft: { x: keyMove, y: 0 },
  ArrowRight: { x: -keyMove, y: 0 },
  ArrowUp: { x: 0, y: keyMove },
};

const zooms: Record<string, (zoom: number) => number> = {
  '+': largerStep,
  '-': smallerStep,
  '0': () => wholePicture.zoom,
  '=': largerStep,
};

const useKeys = ({ view, changeView }: ShownContextValue) => {
  const { turn } = useImageViewer();

  return (event: React.KeyboardEvent<HTMLElement>) => {
    const { key, target, currentTarget } = event;
    if (event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return;
    if (target instanceof Element && target.closest(typing) !== null) return;

    const zoom = zooms[key];
    if (zoom !== undefined) {
      event.preventDefault();
      return changeView((last, room) => zoomAround(last, zoom(last.zoom), center, room));
    }

    const move = moves[key];
    if (move === undefined) return;
    event.preventDefault();
    if (isZoomed(view)) return changeView((last, room) => moveBy(last, move, room));
    if (move.x === 0) return;
    const isRtl = getComputedStyle(currentTarget).direction === 'rtl';
    turn((key === 'ArrowRight') === isRtl ? 'previous' : 'next');
  };
};

const useNeighborsReady = () => {
  const { next, previous } = useImageViewer();
  const nextSrc = next?.src;
  const previousSrc = previous?.src;

  useEffect(() => {
    [nextSrc, previousSrc]
      .filter((src) => src !== undefined)
      .forEach((src) => Object.assign(new Image(), { src }));
  }, [nextSrc, previousSrc]);
};

const NeighborsReady = () => {
  useNeighborsReady();
  return null;
};

export function ImageViewerPopup({
  className,
  children,
  onKeyDown,
  viewportProps,
  ...props
}: React.ComponentProps<typeof DialogPopup>): React.ReactElement {
  const shown = useShownImage();
  const popupRef = useRef<HTMLDivElement>(null);
  const handleKeys = useKeys(shown);
  const handleKeyDown: typeof onKeyDown = (event) => {
    onKeyDown?.(event);
    handleKeys(event);
  };

  return (
    <DialogPopup
      className={cn(
        '[--viewer-height:min(100dvh-3.5rem,56rem)] h-(--viewer-height) max-sm:h-[calc(100dvh-3rem)] sm:max-w-[calc(var(--viewer-height)*1.4)]',
        className
      )}
      data-image-viewer=""
      initialFocus={popupRef}
      onKeyDown={handleKeyDown}
      ref={popupRef}
      viewportProps={{
        ...viewportProps,
        className: cn('sm:grid-rows-[1fr_auto_1fr]', viewportProps?.className),
      }}
      {...props}
    >
      <NeighborsReady />
      {children ?? (
        <>
          <ImageViewerHeader />
          <ImageViewerStage />
          <ImageViewerFooter />
        </>
      )}
    </DialogPopup>
  );
}

export function ImageViewerHeader({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const { image } = useImageViewer();

  return (
    <div
      className={cn(
        'flex h-13 shrink-0 items-center gap-2.5 ps-4 pe-13 max-sm:h-14 max-sm:pe-14',
        className
      )}
      data-slot="image-viewer-header"
      {...props}
    >
      {children ?? (
        <>
          <DialogTitle className="min-w-0 truncate font-semibold text-base leading-5.5">
            {image?.name}
          </DialogTitle>
          <ImageViewerNote>{image?.note}</ImageViewerNote>
        </>
      )}
    </div>
  );
}

export function ImageViewerNote({
  className,
  ...props
}: React.ComponentProps<'p'>): React.ReactElement {
  return (
    <p
      className={cn('shrink-0 text-muted-foreground text-sm sm:text-[.8125rem]', className)}
      data-slot="image-viewer-note"
      {...props}
    />
  );
}

const controls = 'a, button, input, textarea, select, label, [data-slot=image-viewer-over]';
const isControl = (target: EventTarget | null) =>
  target instanceof Element && target.closest(controls) !== null;

const pointIn = (stage: HTMLElement, { x, y }: Point): Point => {
  const { height, left, top, width } = stage.getBoundingClientRect();
  return { x: x - left - width / 2, y: y - top - height / 2 };
};

const pinchSpeed = 0.01;

const useWheel = ({ changeView, stageRef }: ShownContextValue) => {
  useEffect(() => {
    const { current: stage } = stageRef;
    if (stage === null) return undefined;

    const handleWheel = (event: WheelEvent) => {
      if (isControl(event.target)) return;
      event.preventDefault();
      const point = pointIn(stage, { x: event.clientX, y: event.clientY });
      const growth = Math.exp(-event.deltaY * pinchSpeed);
      const move = { x: -event.deltaX, y: -event.deltaY };
      changeView((view, room) =>
        event.ctrlKey || event.metaKey
          ? zoomAround(view, view.zoom * growth, point, room)
          : moveBy(view, move, room)
      );
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [changeView, stageRef]);
};

type Finger = Point & { id: number };
type Touch = { fingers: readonly Finger[]; start: Point; startedAt: number; hadTwo: boolean };

const noTouch: Touch = { fingers: [], hadTwo: false, start: center, startedAt: 0 };

const useFingers = ({ view: shownView, changeView }: ShownContextValue) => {
  const { turn } = useImageViewer();
  const touch = useRef(noTouch);

  const handleDown = (event: React.PointerEvent<HTMLElement>) => {
    if (isControl(event.target) || event.button !== 0) return;
    const { clientX: x, clientY: y, pointerId: id, timeStamp } = event;
    event.currentTarget.setPointerCapture(id);
    const fingers = [...touch.current.fingers, { id, x, y }].slice(-2);
    touch.current =
      fingers.length === 1
        ? { fingers, hadTwo: false, start: { x, y }, startedAt: timeStamp }
        : { ...touch.current, fingers, hadTwo: true };
  };

  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    const { currentTarget: stage, clientX: x, clientY: y, pointerId: id } = event;
    const { fingers } = touch.current;
    const last = fingers.find((finger) => finger.id === id);
    if (last === undefined) return;
    const other = fingers.find((finger) => finger.id !== id);
    touch.current = {
      ...touch.current,
      fingers: fingers.map((finger) => (finger.id === id ? { id, x, y } : finger)),
    };

    const now = { x, y };

    if (other === undefined)
      return changeView((view, room) => moveBy(view, { x: x - last.x, y: y - last.y }, room));

    const second = pointIn(stage, other);
    const before = { one: pointIn(stage, last), other: second };
    const after = { one: pointIn(stage, now), other: second };
    changeView((view, room) => pinchBy(view, before, after, room));
  };

  const handleUp = (event: React.PointerEvent<HTMLElement>) => {
    const { fingers, hadTwo, start, startedAt } = touch.current;
    const { clientX, clientY, pointerId, pointerType, timeStamp, type } = event;
    if (!fingers.some(({ id }) => id === pointerId)) return;
    const left = fingers.filter(({ id }) => id !== pointerId);
    touch.current = left.length === 0 ? noTouch : { ...touch.current, fingers: left };

    const canTurn =
      type === 'pointerup' && pointerType !== 'mouse' && !hadTwo && !isZoomed(shownView);
    if (!canTurn) return;
    const way = wayOfSwipe({ x: clientX - start.x, y: clientY - start.y }, timeStamp - startedAt);
    if (way !== undefined) turn(way);
  };

  return {
    onPointerCancel: handleUp,
    onPointerDown: handleDown,
    onPointerMove: handleMove,
    onPointerUp: handleUp,
  };
};

export function ImageViewerStage({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const shown = useShownImage();
  const { changeView, stageRef, status, view } = shown;
  const fingers = useFingers(shown);
  useWheel(shown);

  const handleDoubleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (isControl(event.target)) return;
    const point = pointIn(event.currentTarget, { x: event.clientX, y: event.clientY });
    changeView(
      (last, room) => zoomAround(last, isZoomed(last) ? 1 : doublePressZoom, point, room),
      true
    );
  };

  return (
    <div
      className={cn(
        'relative mx-(--dialog-ring) grid min-h-0 flex-1 touch-none select-none place-items-center overflow-hidden bg-[color-mix(in_srgb,var(--popover),var(--foreground)_6%)] [container-type:size] dark:bg-background',
        isZoomed(view) && 'cursor-grab active:cursor-grabbing',
        className
      )}
      data-slot="image-viewer-stage"
      data-status={status}
      data-zoomed={isZoomed(view) ? '' : undefined}
      onDoubleClick={handleDoubleClick}
      ref={stageRef}
      {...fingers}
      {...props}
    >
      {children ?? <ImageViewerPicture />}
    </div>
  );
}

const Waiting = () => {
  const { words } = useImages();
  const isLong = useLoaderVisible(true);
  return isLong ? <Loader className="col-start-1 row-start-1" label={words.loading} /> : null;
};

export function ImageViewerPicture({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const { image } = useImageViewer();
  const { isGliding, pictureRef, src, status, tries, update, view } = useShownImage();
  if (image === undefined) return <ImageViewerProblem />;
  if (status === 'failed') return <ImageViewerProblem />;

  return (
    <>
      {status === 'loading' && <Waiting />}
      <div
        className={cn(
          'relative col-start-1 row-start-1',
          status === 'loading' && 'opacity-0',
          isGliding &&
            'transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          className
        )}
        data-slot="image-viewer-picture"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
        {...props}
      >
        <img
          alt={image.alt ?? image.name}
          className="block max-h-[100cqh] max-w-[100cqw]"
          draggable={false}
          key={`${src} ${tries}`}
          onError={() => update(() => ({ status: 'failed' }))}
          onLoad={() => update(() => ({ status: 'ready' }))}
          ref={pictureRef}
          src={image.src}
        />
        {status === 'ready' && children}
      </div>
    </>
  );
}

export function ImageViewerMap({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement | null {
  const { image } = useImageViewer();
  const { room, view } = useShownImage();
  if (image === undefined || room === undefined || !isZoomed(view)) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute end-2.5 bottom-2.5 rounded-md border bg-popover p-0.75 shadow-md/10',
        className
      )}
      data-slot="image-viewer-map"
      {...props}
    >
      <div className="relative overflow-hidden rounded-[3px]">
        <img alt="" className="block max-h-24 max-w-28" src={image.src} />
        <div
          className="absolute rounded-xs border-2 border-primary"
          style={partInView(view, room)}
        />
      </div>
    </div>
  );
}

export function ImageViewerMessage({
  icon,
  title,
  description,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<'div'>, 'title'> & {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      className={cn(
        'flex max-w-80 select-text flex-col items-center gap-3 text-balance p-4 text-center text-sm [&>svg]:size-6 [&>svg]:text-muted-foreground',
        className
      )}
      data-slot="image-viewer-message"
      {...props}
    >
      {icon}
      <div className="flex flex-col gap-0.5">
        <p className="font-semibold">{title}</p>
        {description !== undefined && <p className="text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function ImageViewerProblem() {
  const { words } = useImages();
  const { image } = useImageViewer();
  const { update } = useShownImage();
  const format = formatNobodyShows(image?.name ?? '');

  if (format !== undefined)
    return (
      <ImageViewerMessage
        description={words.downloadToOpen}
        icon={<ImageOffIcon aria-hidden="true" />}
        role="alert"
        title={words.cannotShow(format)}
      />
    );

  return (
    <ImageViewerMessage
      description={words.checkConnection}
      icon={<CircleAlertIcon aria-hidden="true" />}
      role="alert"
      title={words.notLoaded}
    >
      <Button
        onClick={() => update(({ tries }) => ({ status: 'loading', tries: tries + 1 }))}
        variant="outline"
      >
        {words.tryAgain}
      </Button>
    </ImageViewerMessage>
  );
}

export function ImageViewerFooter({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogFooter>): React.ReactElement {
  return (
    <DialogFooter
      className={cn('flex-row items-center justify-start sm:justify-start', className)}
      {...props}
    >
      {children ?? (
        <>
          <ImageViewerArrows />
          <ImageViewerPlace />
          <ImageViewerZoom />
          <ImageViewerDownload />
        </>
      )}
    </DialogFooter>
  );
}

export function ImageViewerArrows({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement | null {
  const { words } = useImages();
  const { count, next, previous, turn } = useImageViewer();
  if (count < 2) return null;

  return (
    <div
      className={cn('flex shrink-0 gap-2', className)}
      data-slot="image-viewer-arrows"
      {...props}
    >
      <Button
        aria-label={words.previous}
        disabled={previous === undefined}
        focusableWhenDisabled
        onClick={() => turn('previous')}
        size="icon"
        variant="outline"
      >
        <ChevronLeftIcon className="rtl:rotate-180" />
      </Button>
      <Button
        aria-label={words.next}
        disabled={next === undefined}
        focusableWhenDisabled
        onClick={() => turn('next')}
        size="icon"
        variant="outline"
      >
        <ChevronRightIcon className="rtl:rotate-180" />
      </Button>
    </div>
  );
}

export function ImageViewerPlace({
  className,
  children,
  ...props
}: React.ComponentProps<'p'>): React.ReactElement {
  const { words } = useImages();
  const { count, image, number } = useImageViewer();
  const place = count > 1 ? words.place(number, count) : '';

  return (
    <p
      aria-live="polite"
      className={cn(
        'min-w-0 flex-1 truncate ps-1 text-muted-foreground text-sm tabular-nums sm:text-[.8125rem]',
        className
      )}
      data-slot="image-viewer-place"
      {...props}
    >
      {children ?? place}
      {count > 1 && <span className="sr-only">, {image?.name}</span>}
    </p>
  );
}

export function ImageViewerZoom({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const { words } = useImages();
  const { changeView, status, view } = useShownImage();
  const isReady = status === 'ready';
  const zoomBy = (step: (zoom: number) => number) =>
    changeView((last, room) => zoomAround(last, step(last.zoom), center, room), true);

  return (
    <div
      className={cn('flex shrink-0 items-center gap-1 max-sm:hidden', className)}
      data-slot="image-viewer-zoom"
      {...props}
    >
      <Button
        aria-label={words.smaller}
        disabled={!isReady || !isZoomed(view)}
        focusableWhenDisabled
        onClick={() => zoomBy(smallerStep)}
        size="icon"
        variant="ghost"
      >
        <MinusIcon />
      </Button>
      {isZoomed(view) && (
        <output className="w-10 text-center text-[.8125rem] tabular-nums">{percentOf(view)}</output>
      )}
      <Button
        aria-label={words.larger}
        disabled={!isReady || isLargest(view)}
        focusableWhenDisabled
        onClick={() => zoomBy(largerStep)}
        size="icon"
        variant="ghost"
      >
        <PlusIcon />
      </Button>
    </div>
  );
}

export function ImageViewerDownload({
  children,
  ...props
}: React.ComponentProps<typeof Button>): React.ReactElement {
  const { words } = useImages();
  const { image } = useImageViewer();

  return (
    <Button
      icon={<DownloadIcon aria-hidden="true" />}
      nativeButton={false}
      render={(link) => (
        <a {...link} download={image?.name} href={image?.src}>
          {link.children}
        </a>
      )}
      variant="outline"
      {...props}
    >
      {children ?? words.download}
    </Button>
  );
}
