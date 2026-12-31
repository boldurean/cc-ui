'use client';

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleAlertIcon,
  DownloadIcon,
  ImageOffIcon,
  MinusIcon,
  PlusIcon,
  XIcon,
} from 'lucide-react';
import type React from 'react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import {
  flightFrom,
  formatNobodyShows,
  type Goal,
  goalOf,
  groundUnder,
  isLargest,
  isPulledAway,
  isZoomed,
  largerStep,
  moveBy,
  partInView,
  percentOf,
  pinchBy,
  placeOf,
  type Point,
  type Room,
  slideTowards,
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
  DialogBackdrop,
  DialogPortal,
  DialogPrimitive,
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
  srcSet?: string;
};

export const imageViewerWords = {
  cannotShow: (format: string) => `This browser cannot show ${format} photos`,
  checkConnection: 'Check your connection and try again.',
  close: 'Close',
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

const triggerOf = (viewer: string, src: string) =>
  [...document.querySelectorAll<HTMLElement>('[data-slot=image-viewer-trigger]')].find(
    ({ dataset }) => dataset.viewer === viewer && dataset.image === src
  );

const imageIn = (element?: Element) =>
  element instanceof HTMLImageElement ? element : element?.querySelector('img');

const radiusOf = (...elements: readonly Element[]) =>
  elements
    .map((element) => Number.parseFloat(getComputedStyle(element).borderTopLeftRadius))
    .find((radius) => radius > 0) ?? 0;

const smallPictureIn = (trigger?: HTMLElement) => {
  const image = imageIn(trigger);
  if (!trigger || !image) return undefined;
  const { height, width, x, y } = image.getBoundingClientRect();
  if (width === 0 || height === 0) return undefined;
  const isWhole = getComputedStyle(image).objectFit === 'contain';
  return { height, isWhole, radius: radiusOf(image, trigger), width, x, y };
};

const startOfFlight = (picture: HTMLElement, trigger?: HTMLElement) => {
  const small = smallPictureIn(trigger);
  if (small === undefined) return { '--from-clip': '', '--from-move': '', '--from-scale': '' };
  const { x, y } = (picture.offsetParent ?? document.body).getBoundingClientRect();
  const { clip, move, scale } = flightFrom(small, {
    height: picture.offsetHeight,
    width: picture.offsetWidth,
    x: x + picture.offsetLeft,
    y: y + picture.offsetTop,
  });
  return {
    '--from-clip': `inset(${clip.y}px ${clip.x}px round ${clip.radius}px)`,
    '--from-move': `${move.x}px ${move.y}px`,
    '--from-scale': `${scale}`,
  };
};

const useFlight = (viewer: string, src: string) => {
  const flightRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);

  const findStart = useCallback(() => {
    const { current: picture } = flightRef;
    if (picture === null) return;
    const start = startOfFlight(picture, triggerOf(viewer, src));
    picture.toggleAttribute('data-from-nowhere', start['--from-move'] === '');
    Object.entries(start).forEach(([name, value]) => picture.style.setProperty(name, value));
  }, [src, viewer]);

  const pull = useCallback((by?: Point) => {
    const { current: picture } = flightRef;
    const { current: ground } = groundRef;
    const transition = by === undefined ? '' : 'none';
    Object.assign(picture?.style ?? {}, {
      transition,
      translate: by === undefined ? '' : `${by.x}px ${by.y}px`,
    });
    Object.assign(ground?.style ?? {}, {
      opacity: by === undefined ? '' : `${groundUnder(by)}`,
      transition,
    });
    picture?.closest('[data-image-viewer]')?.toggleAttribute('data-pulled', by !== undefined);
  }, []);

  const slide = useCallback((x: number) => {
    const { current: picture } = flightRef;
    Object.assign(picture?.style ?? {}, { transition: 'none', translate: `${x}px` });
    picture?.closest('[data-image-viewer]')?.toggleAttribute('data-turning', true);
  }, []);

  const settle = useCallback(() => {
    const { current: picture } = flightRef;
    if (picture === null) return;
    picture.getBoundingClientRect();
    Object.assign(picture.style, { transition: '', translate: '' });
    void Promise.all(picture.getAnimations().map(({ finished }) => finished)).then(
      () => picture.closest('[data-image-viewer]')?.removeAttribute('data-turning'),
      () => undefined
    );
  }, []);

  return { findStart, flightRef, groundRef, pull, settle, slide };
};

const useShown = (viewer: string, src: string) => {
  const [state, setState] = useState(() => freshly(src));
  const flight = useFlight(viewer, src);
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

  return { ...shown, ...flight, changeView, pictureRef, stageRef, startOver, update };
};

type Source = { media?: string; srcSet?: string; type?: string };
type Preview = { of: string; src: string; ratio: number; sources: readonly Source[] };

type ImageViewerContextValue = {
  close: () => void;
  first: string;
  images: readonly ImageViewerImage[];
  preview?: Preview;
  setPreview: (preview?: Preview) => void;
  setValue: (src: string) => void;
  value: string;
  viewer: string;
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
  onOpenChange,
  onOpenChangeComplete,
  ...props
}: ImageViewerProps): React.ReactElement {
  const viewer = useId();
  const first = defaultValue ?? images.at(0)?.src ?? '';
  const [own, setOwn] = useState(first);
  const [preview, setPreview] = useState<Preview>();
  const value = controlled ?? own;
  const actionsRef = useRef<DialogPrimitive.Root.Actions>(null);
  const shown = useShown(viewer, value);
  const { findStart, startOver, update } = shown;
  const context = useMemo(
    () => ({
      close: () => actionsRef.current?.close(),
      first,
      images,
      preview,
      setPreview,
      setValue: (src: string) => {
        setOwn(src);
        onValueChange?.(src);
      },
      value,
      viewer,
      words: { ...imageViewerWords, ...words },
    }),
    [first, images, onValueChange, preview, value, viewer, words]
  );

  const handleOpenChange: typeof onOpenChange = (open, details) => {
    onOpenChange?.(open, details);
    if (open || details.isCanceled) return;
    findStart();
    update(() => ({ view: wholePicture }));
  };
  const handleOpenChangeComplete = (open: boolean) => {
    onOpenChangeComplete?.(open);
    if (!open) startOver();
  };

  return (
    <ImageViewerContext value={context}>
      <ShownContext value={shown}>
        <Dialog
          actionsRef={actionsRef}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={handleOpenChangeComplete}
          {...props}
        >
          {children}
        </Dialog>
      </ShownContext>
    </ImageViewerContext>
  );
}

const sourcesAround = (image: HTMLImageElement): readonly Source[] =>
  [...(image.closest('picture')?.querySelectorAll('source') ?? [])].map((source) => ({
    media: source.getAttribute('media') ?? undefined,
    srcSet: source.srcset,
    type: source.getAttribute('type') ?? undefined,
  }));

const previewIn = (trigger: Element, of: string): Preview | undefined => {
  const image = imageIn(trigger);
  if (!image || image.naturalWidth === 0) return undefined;
  return {
    of,
    ratio: image.naturalWidth / image.naturalHeight,
    sources: image.getAttribute('src') === of ? sourcesAround(image) : [],
    src: image.currentSrc,
  };
};

export function ImageViewerTrigger({
  value,
  onClick,
  onPointerDown,
  className,
  ...props
}: DialogPrimitive.Trigger.Props & { value?: string }): React.ReactElement {
  const { first, setPreview, setValue, viewer } = useImages();
  const src = value ?? first;
  const handlePointerDown: typeof onPointerDown = (event) => {
    onPointerDown?.(event);
    Object.assign(new Image(), { src });
  };
  const handleClick: typeof onClick = (event) => {
    onClick?.(event);
    setPreview(previewIn(event.currentTarget, src));
    if (value !== undefined) setValue(value);
  };

  return (
    <DialogTrigger
      className={cn(
        'data-away:opacity-0 **:data-away:opacity-0',
        props.render === undefined &&
          'cursor-zoom-in overflow-hidden rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
      data-image={src}
      data-slot="image-viewer-trigger"
      data-viewer={viewer}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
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

const controls =
  'a, button, input, textarea, select, label, h2, p, li, [data-slot=image-viewer-footer], [data-slot=image-viewer-message], [data-slot=image-viewer-over]';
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
type Touch = {
  fingers: readonly Finger[];
  start: Point;
  startedAt: number;
  slidBy: number;
  hadTwo: boolean;
  isPress: boolean;
  goal?: Goal;
};

const noTouch: Touch = {
  fingers: [],
  hadTwo: false,
  isPress: false,
  slidBy: 0,
  start: center,
  startedAt: 0,
};
const tremble = 4;
const gap = 24;

const slidByNow = (picture: HTMLElement | null) =>
  picture?.closest('[data-turning]') ? Number.parseFloat(getComputedStyle(picture).translate) : 0;

const useFingers = (shown: ShownContextValue) => {
  const { view: shownView, changeView, flightRef, pull, settle, slide, stageRef } = shown;
  const { close } = useImages();
  const { count, next, previous, turn } = useImageViewer();
  const touch = useRef(noTouch);

  const handleDown = (event: React.PointerEvent<HTMLElement>) => {
    if (isControl(event.target) || event.button !== 0) return;
    const { clientX: x, clientY: y, pointerId: id, timeStamp } = event;
    event.preventDefault();
    event.currentTarget.setPointerCapture(id);
    const fingers = [...touch.current.fingers, { id, x, y }].slice(-2);
    const isFirst = fingers.length === 1;
    const slidBy = slidByNow(flightRef.current);
    touch.current = isFirst
      ? { fingers, hadTwo: false, isPress: true, slidBy, start: { x, y }, startedAt: timeStamp }
      : { ...touch.current, fingers, goal: undefined, hadTwo: true, isPress: false };
    if (!isFirst) return pull();
    if (slidBy !== 0) slide(slidBy);
  };

  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    const { clientX: x, clientY: y, pointerId: id, pointerType } = event;
    const { current: stage } = stageRef;
    const { fingers, hadTwo, slidBy, start } = touch.current;
    const last = fingers.find((finger) => finger.id === id);
    if (last === undefined) return;
    const other = fingers.find((finger) => finger.id !== id);
    const by = { x: x - start.x, y: y - start.y };
    const isPress = touch.current.isPress && Math.hypot(by.x, by.y) < tremble;
    const isFree = !isPress && !hadTwo && !isZoomed(shownView);
    const goal =
      touch.current.goal ?? (isFree ? goalOf(by, pointerType !== 'mouse' && count > 1) : undefined);
    touch.current = {
      ...touch.current,
      fingers: fingers.map((finger) => (finger.id === id ? { id, x, y } : finger)),
      goal,
      isPress,
    };

    if (other !== undefined && stage !== null) {
      const second = pointIn(stage, other);
      const before = { one: pointIn(stage, last), other: second };
      const after = { one: pointIn(stage, { x, y }), other: second };
      return changeView((view, room) => pinchBy(view, before, after, room));
    }
    if (isZoomed(shownView))
      return changeView((view, room) => moveBy(view, { x: x - last.x, y: y - last.y }, room));
    if (goal === 'turn') return slide(slideTowards(slidBy + by.x, { next, previous }));
    if (goal === 'pull') pull(by);
  };

  const slideOver = (way: Way, slidBy: number) => {
    const { current: before } = flightRef;
    const length = (stageRef.current?.clientWidth ?? 0) + gap;
    flushSync(() => turn(way));
    if (flightRef.current !== before) slide(slidBy + (way === 'next' ? length : -length));
  };

  const handleUp = (event: React.PointerEvent<HTMLElement>) => {
    const { fingers, goal, slidBy, start, startedAt } = touch.current;
    const { clientX, clientY, pointerId, timeStamp, type } = event;
    if (!fingers.some(({ id }) => id === pointerId)) return;
    touch.current = { ...touch.current, fingers: fingers.filter(({ id }) => id !== pointerId) };
    const by = { x: clientX - start.x, y: clientY - start.y };
    const time = timeStamp - startedAt;
    const isDone = type === 'pointerup';

    if (goal === 'turn') {
      const way = isDone ? wayOfSwipe({ x: by.x, y: 0 }, time) : undefined;
      if (way !== undefined) slideOver(way, slidBy + by.x);
      return settle();
    }
    pull();
    if (goal === 'pull' && isDone && isPulledAway(by, time)) close();
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (touch.current.isPress && !isControl(event.target)) close();
  };

  return {
    onClick: handleClick,
    onPointerCancel: handleUp,
    onPointerDown: handleDown,
    onPointerMove: handleMove,
    onPointerUp: handleUp,
  };
};

const thereUntilThePictureIsHome = 'transition-opacity duration-300 data-ending-style:opacity-99';

const aroundThePicture =
  'transition-opacity delay-100 duration-200 in-data-ending-style:opacity-0 in-data-pulled:opacity-0 in-data-starting-style:opacity-0 in-data-ending-style:delay-0 in-data-ending-style:duration-100 in-data-pulled:delay-0';

const readableOverThePicture = 'in-data-zoomed:bg-[#2a2b2e]/94 in-data-zoomed:backdrop-blur-xl';

export function ImageViewerPopup({
  className,
  children,
  onKeyDown,
  showCloseButton = true,
  backdropProps,
  closeProps,
  portalProps,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  backdropProps?: DialogPrimitive.Backdrop.Props;
  closeProps?: DialogPrimitive.Close.Props;
  portalProps?: DialogPrimitive.Portal.Props;
}): React.ReactElement {
  const { value, viewer, words } = useImages();
  const { image } = useImageViewer();
  const shown = useShownImage();
  const popupRef = useRef<HTMLDivElement>(null);
  const handleKeys = useKeys(shown);
  const fingers = useFingers(shown);
  const handleKeyDown: typeof onKeyDown = (event) => {
    onKeyDown?.(event);
    handleKeys(event);
  };

  return (
    <DialogPortal {...portalProps}>
      <DialogBackdrop
        data-slot="image-viewer-ground"
        ref={shown.groundRef}
        {...backdropProps}
        className={cn(
          'bg-[#0c0d0f]/92 backdrop-blur-md duration-300 data-ending-style:pointer-events-none',
          backdropProps?.className
        )}
      />
      <DialogPrimitive.Popup
        aria-label={image?.name}
        className={cn(
          'dark fixed inset-0 z-50 flex cursor-zoom-out touch-none flex-col overflow-hidden text-foreground scheme-dark [&_:is(h2,p,li)]:cursor-auto outline-none data-ending-style:pointer-events-none',
          thereUntilThePictureIsHome,
          className
        )}
        data-image-viewer=""
        data-slot="image-viewer-popup"
        data-zoomed={isZoomed(shown.view) ? '' : undefined}
        finalFocus={() => triggerOf(viewer, value) ?? true}
        initialFocus={popupRef}
        onKeyDown={handleKeyDown}
        ref={popupRef}
        {...fingers}
        {...props}
      >
        {children ?? (
          <>
            <ImageViewerHeader />
            <ImageViewerStage />
            <ImageViewerFooter />
          </>
        )}
        {showCloseButton && (
          <DialogPrimitive.Close
            aria-label={words.close}
            render={<Button size="icon" variant="ghost" />}
            {...closeProps}
            className={cn(
              'absolute end-2.5 top-2.5 z-1 sm:top-3 in-data-zoomed:hover:bg-[#3a3b3f]',
              readableOverThePicture,
              aroundThePicture,
              closeProps?.className
            )}
          >
            <XIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

export function ImageViewerExtra({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('min-w-0 shrink-0', aroundThePicture, className)}
      data-slot="image-viewer-extra"
      {...props}
    />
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
        'relative z-1 flex h-14 shrink-0 items-center gap-2.5 ps-5 pe-15',
        aroundThePicture,
        className
      )}
      data-slot="image-viewer-header"
      {...props}
    >
      {children ?? (
        <div
          className={cn(
            '-mx-2.5 flex h-9 min-w-0 items-center gap-2.5 rounded-lg px-2.5 sm:h-8',
            readableOverThePicture
          )}
        >
          <DialogTitle className="min-w-0 truncate font-semibold text-base leading-5.5">
            {image?.name}
          </DialogTitle>
          <ImageViewerNote>{image?.note}</ImageViewerNote>
        </div>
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

export function ImageViewerStage({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const shown = useShownImage();
  const { stageRef, status, view } = shown;
  useWheel(shown);

  return (
    <div
      className={cn(
        'relative mx-3 grid min-h-0 flex-1 select-none place-items-center [container-type:size] first:my-3 sm:mx-6 sm:first:my-6',
        isZoomed(view) && 'cursor-grab active:cursor-grabbing',
        className
      )}
      data-slot="image-viewer-stage"
      data-status={status}
      data-zoomed={isZoomed(view) ? '' : undefined}
      ref={stageRef}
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

const onItsWay =
  'duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] in-data-starting-style:transition-none in-data-ending-style:duration-300';

const flight = cn(
  'transition-[translate,scale,opacity] in-data-ending-style:transition-[translate,scale,opacity,transform]',
  'motion-safe:in-data-ending-style:[scale:var(--from-scale,0.98)] motion-safe:in-data-ending-style:[translate:var(--from-move,0_0)]',
  'motion-safe:in-data-starting-style:[scale:var(--from-scale,0.98)] motion-safe:in-data-starting-style:[translate:var(--from-move,0_0)]',
  'data-from-nowhere:in-data-ending-style:opacity-0 data-from-nowhere:in-data-starting-style:opacity-0',
  'motion-reduce:transition-opacity motion-reduce:in-data-ending-style:opacity-0 motion-reduce:in-data-starting-style:opacity-0'
);

const cut = cn(
  'block transition-[clip-path] [clip-path:inset(0_round_var(--radius-lg))]',
  'motion-safe:in-data-ending-style:[clip-path:var(--from-clip,inset(0_round_var(--radius-lg)))] motion-safe:in-data-starting-style:[clip-path:var(--from-clip,inset(0_round_var(--radius-lg)))]'
);

const beside: Record<Way, string> = {
  next: 'left-[calc(50%+100cqw+1.5rem)]',
  previous: 'left-[calc(50%-100cqw-1.5rem)]',
};

const Neighbor = ({ way }: { way: Way }) => {
  const { [way]: image } = useImageViewer();
  if (image === undefined) return null;

  return (
    <img
      alt=""
      className={cn(
        'absolute top-1/2 hidden max-h-[100cqh] max-w-[100cqw] -translate-1/2 rounded-lg in-data-turning:block',
        beside[way]
      )}
      draggable={false}
      sizes={image.srcSet && '100vw'}
      src={image.src}
      srcSet={image.srcSet}
    />
  );
};

export function ImageViewerPicture({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const { preview, value, viewer } = useImages();
  const { image } = useImageViewer();
  const { findStart, flightRef, isGliding, pictureRef, src, status, tries, update, view } =
    useShownImage();
  const isLoading = status === 'loading';
  const pressed = preview?.of === src ? preview : undefined;

  useLayoutEffect(() => {
    const small = imageIn(triggerOf(viewer, value));
    findStart();
    small?.setAttribute('data-away', '');
    window.addEventListener('resize', findStart);
    return () => {
      small?.removeAttribute('data-away');
      window.removeEventListener('resize', findStart);
    };
  }, [findStart, value, viewer]);

  useLayoutEffect(() => {
    const { current: picture } = pictureRef;
    if (picture?.complete && picture.naturalWidth > 0) update(() => ({ status: 'ready' }));
  }, [pictureRef, update]);

  if (image === undefined || status === 'failed') return <ImageViewerProblem />;

  return (
    <>
      <div
        className={cn(
          'relative col-start-1 row-start-1',
          onItsWay,
          flight,
          isGliding && 'transition-transform duration-200 motion-reduce:transition-none',
          className
        )}
        data-slot="image-viewer-picture"
        key={src}
        ref={flightRef}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
        {...props}
      >
        {isLoading && pressed !== undefined && (
          <img
            alt=""
            className={cn(onItsWay, cut)}
            src={pressed.src}
            style={{ aspectRatio: pressed.ratio, width: `min(100cqw, ${pressed.ratio} * 100cqh)` }}
          />
        )}
        <picture className="contents">
          {pressed?.sources.map(({ media, srcSet, type }) => (
            <source
              key={`${media} ${type} ${srcSet}`}
              media={media}
              sizes="100vw"
              srcSet={srcSet}
              type={type}
            />
          ))}
          <img
            alt={image.alt ?? image.name}
            className={cn(
              onItsWay,
              cut,
              'max-h-[100cqh] max-w-[100cqw]',
              isLoading && 'absolute inset-0 opacity-0'
            )}
            draggable={false}
            key={`${src} ${tries}`}
            onError={() => update(() => ({ status: 'failed' }))}
            onLoad={() => update(() => ({ status: 'ready' }))}
            ref={pictureRef}
            sizes={image.srcSet && '100vw'}
            src={image.src}
            srcSet={image.srcSet}
          />
        </picture>
        {status === 'ready' && children !== undefined && (
          <ImageViewerExtra className="absolute inset-0">{children}</ImageViewerExtra>
        )}
        <Neighbor way="previous" />
        <Neighbor way="next" />
      </div>
      {isLoading && <Waiting />}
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
          className="absolute rounded-xs border-2 border-white shadow-[0_0_0_100vmax_#0c0d0f8c]"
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
        'flex max-w-80 cursor-auto select-text flex-col items-center gap-3 text-balance p-4 text-center text-sm [&>svg]:size-6 [&>svg]:text-muted-foreground',
        aroundThePicture,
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
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'relative z-1 mx-auto mt-3 cursor-default mb-[max(--spacing(4),env(safe-area-inset-bottom,0px))] flex w-fit max-w-[calc(100%-1.5rem)] shrink-0 items-center gap-1 rounded-xl bg-[#2a2b2e]/94 p-1 shadow-lg/20 backdrop-blur-xl',
        aroundThePicture,
        className
      )}
      data-slot="image-viewer-footer"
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
    </div>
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
      className={cn('flex shrink-0 gap-1', className)}
      data-slot="image-viewer-arrows"
      {...props}
    >
      <Button
        aria-label={words.previous}
        disabled={previous === undefined}
        focusableWhenDisabled
        onClick={() => turn('previous')}
        size="icon"
        variant="ghost"
      >
        <ChevronLeftIcon className="rtl:rotate-180" />
      </Button>
      <Button
        aria-label={words.next}
        disabled={next === undefined}
        focusableWhenDisabled
        onClick={() => turn('next')}
        size="icon"
        variant="ghost"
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
        'min-w-0 flex-1 truncate px-1.5 text-muted-foreground text-sm tabular-nums empty:hidden sm:text-[.8125rem]',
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
      variant="ghost"
      {...props}
    >
      {children ?? words.download}
    </Button>
  );
}

export type ImageZoomProps = React.ComponentProps<'img'> & { alt: string; src: string };

export function ImageZoom({
  alt,
  src,
  srcSet,
  className,
  ...props
}: ImageZoomProps): React.ReactElement {
  return (
    <ImageViewer images={[{ alt, name: alt, src, srcSet }]}>
      <ImageViewerTrigger
        className={cn(
          'cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          className
        )}
        nativeButton={false}
        render={<img alt={alt} src={src} srcSet={srcSet} {...props} />}
      />
      <ImageViewerPopup closeProps={{ className: 'not-focus-visible:sr-only' }}>
        <ImageViewerStage />
      </ImageViewerPopup>
    </ImageViewer>
  );
}
