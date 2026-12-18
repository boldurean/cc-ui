'use client';

import { cn } from 'cn';
import type React from 'react';
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';

type Orientation = 'horizontal' | 'vertical';

/** How large a panel is, in px, and whether it is folded. Without a size it shares the room. */
export type PanelPlace = { size?: number; isCollapsed: boolean };

/** How small and how large a panel may get, in px. `collapsed` is its size when it is folded. */
export type PanelLimits = { min: number; max: number; collapsed?: number };

// A key or a button sets the panel running to its new size. While people pull, it follows the hand at
// once. When it folds under the hand, it runs after the hand for a moment.
type Motion = 'rest' | 'run' | 'free' | 'snap';

const clamp = (size: number, { min, max }: PanelLimits) =>
  Math.min(Math.max(size, min), Math.max(min, max));

/** Where a panel lands when people pull it to a size. Half way below the smallest one it folds, and
 *  keeps in mind how large it was. */
export const placeAt = (size: number, before: PanelPlace, limits: PanelLimits): PanelPlace =>
  limits.collapsed !== undefined && size < (limits.collapsed + limits.min) / 2
    ? { size: before.size, isCollapsed: true }
    : { size: clamp(size, limits), isCollapsed: false };

// A folded panel opens with the first press, and a panel at its smallest size folds with the next.
const placeAfterStep = (by: number, place: PanelPlace, limits: PanelLimits): PanelPlace => {
  const { size = limits.min, isCollapsed } = place;
  if (isCollapsed) return by > 0 ? { size: limits.min, isCollapsed: false } : place;
  const canFold = limits.collapsed !== undefined && size <= limits.min;
  if (canFold && by < 0) return { size, isCollapsed: true };
  return { size: clamp(size + by, limits), isCollapsed: false };
};

/** Where a panel goes after a key. `by` is how far an arrow moves it. Other keys leave it alone. */
export const placeAfterKey = (
  key: string,
  by: number,
  place: PanelPlace,
  limits: PanelLimits
): PanelPlace | undefined => {
  if (by !== 0) return placeAfterStep(by, place, limits);
  const places: Record<string, PanelPlace | undefined> = {
    End: { size: limits.max, isCollapsed: false },
    Enter:
      limits.collapsed === undefined ? undefined : { ...place, isCollapsed: !place.isCollapsed },
    Home: { size: limits.min, isCollapsed: false },
  };
  return places[key];
};

type PanelOptions = {
  /** Its size at the start, in px. Without it the panels share the room. */
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  /** Its size when it is folded. With it, people can fold the panel. 0 takes it away. */
  collapsedSize?: number;
  defaultCollapsed?: boolean;
  /** Where people left the panel last time. It wins over the sizes above, and two presses on the
   *  handle still go back to those. */
  savedPlace?: PanelPlace;
  /** Called when people let go of the panel, with the place to save. */
  onSettled?: (place: PanelPlace) => void;
};

/** The size of one panel. Pass what it returns to the panel and to the handle beside it. */
export const useResizablePanel = ({
  collapsedSize,
  defaultCollapsed = false,
  defaultSize,
  maxSize = Number.POSITIVE_INFINITY,
  minSize = 160,
  onSettled,
  savedPlace,
}: PanelOptions = {}) => {
  const id = useId();
  const [place, setPlace] = useState<PanelPlace>(
    savedPlace ?? { isCollapsed: defaultCollapsed, size: defaultSize }
  );
  const [motion, setMotion] = useState<Motion>('rest');

  const settle = (next: PanelPlace) => {
    const isThere = next.size === place.size && next.isCollapsed === place.isCollapsed;
    setMotion(isThere ? 'rest' : 'run');
    setPlace(next);
    onSettled?.(next);
  };

  return {
    ...place,
    id,
    limits: { collapsed: collapsedSize, max: maxSize, min: minSize },
    motion,
    /** Goes along with the hand. */
    follow: (next: PanelPlace, last: PanelPlace) => {
      setPlace(next);
      setMotion((now) => {
        if (next.isCollapsed !== last.isCollapsed) return 'snap';
        return now === 'snap' ? 'snap' : 'free';
      });
    },
    /** It got to its new size. */
    arrive: () => setMotion((now) => (now === 'snap' ? 'free' : now === 'run' ? 'rest' : now)),
    settle,
    /** Folds the panel, or opens it at the size it had. */
    toggle: () => settle({ ...place, isCollapsed: !place.isCollapsed }),
    /** Back to the size at the start. */
    reset: () => settle({ isCollapsed: false, size: defaultSize }),
  };
};

export type ResizablePanelState = ReturnType<typeof useResizablePanel>;

const GroupContext = createContext<{ orientation: Orientation; isStacked: boolean }>({
  isStacked: false,
  orientation: 'horizontal',
});

// In a narrow place the panels stand one below the other. Nothing is folded there, because there is
// nothing to win. The layout itself is CSS, this only tells the panels about it.
const useIsStacked = (orientation: Orientation) => {
  const group = useRef<HTMLDivElement>(null);
  const [isStacked, setIsStacked] = useState(false);

  useEffect(() => {
    const look = () =>
      setIsStacked(
        orientation === 'horizontal' &&
          group.current !== null &&
          getComputedStyle(group.current).flexDirection === 'column'
      );
    const watcher = new ResizeObserver(look);
    if (group.current !== null) watcher.observe(group.current);
    return () => watcher.disconnect();
  }, [orientation]);

  return { group, isStacked };
};

const groups: Record<Orientation, string> = {
  horizontal: 'flex-col gap-1 @lg/resizable:flex-row @lg/resizable:gap-0',
  vertical: 'flex-col',
};

/** Holds the panels and the handles between them, in one gray frame. Inside a panel of another group
 *  the frame goes away. */
export function ResizablePanelGroup({
  className,
  orientation = 'horizontal',
  ...props
}: React.ComponentProps<'div'> & {
  /** Horizontal puts the panels side by side, vertical one below the other. */
  orientation?: Orientation;
}): React.ReactElement {
  const { group, isStacked } = useIsStacked(orientation);

  return (
    <GroupContext value={{ isStacked, orientation }}>
      <div
        className="@container/resizable flex h-full min-h-0 w-full min-w-0 flex-col"
        data-slot="resizable-container"
      >
        <div
          className={cn(
            'flex min-h-0 w-full rounded-2xl bg-[color-mix(in_srgb,var(--background),var(--foreground)_8%)] p-1 dark:bg-[color-mix(in_srgb,var(--background),var(--foreground)_7%)] in-data-[slot=resizable-panel]:h-full in-data-[slot=resizable-panel]:rounded-none in-data-[slot=resizable-panel]:bg-transparent dark:in-data-[slot=resizable-panel]:bg-transparent in-data-[slot=resizable-panel]:p-0',
            groups[orientation],
            className
          )}
          data-orientation={orientation}
          data-slot="resizable-panel-group"
          data-stacked={isStacked ? '' : undefined}
          ref={group}
          {...props}
        />
      </div>
    </GroupContext>
  );
}

const ownSize: Record<Orientation, string> = {
  horizontal:
    'flex-none @lg/resizable:flex-[var(--panel-grow)_1_var(--panel-size)] @lg/resizable:min-w-0',
  vertical: 'min-h-0 flex-[var(--panel-grow)_1_var(--panel-size)]',
};

const restOfRoom: Record<Orientation, string> = {
  horizontal: 'flex-none @lg/resizable:min-w-(--panel-min) @lg/resizable:flex-[1_1_0px]',
  vertical: 'min-h-(--panel-min) flex-[1_1_0px]',
};

// Without a size of its own a panel takes the same share of the room as the one next to it.
const styleOf = (panel: ResizablePanelState | undefined, minSize: number) => {
  if (panel === undefined) return { '--panel-min': `${minSize}px` };
  const size = panel.isCollapsed ? panel.limits.collapsed : panel.size;
  return {
    '--panel-grow': size === undefined ? 1 : 0,
    '--panel-open': `${panel.size ?? 0}px`,
    '--panel-size': `${size ?? 0}px`,
  };
};

const fullSize: Record<Orientation, string> = {
  horizontal: '@lg/resizable:min-w-[calc(var(--panel-open)-2px)]',
  vertical: 'min-h-[calc(var(--panel-open)-2px)]',
};

// A panel that goes away takes the focus with it when it was inside. It moves on to the handle, or to
// the button that opens the panel again.
const useFocusOnLeave = (isGone: boolean) => {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = panel.current;
    if (!isGone || element === null || !element.contains(document.activeElement)) return;
    const next = [
      ...document.querySelectorAll<HTMLElement>(`[aria-controls="${element.id}"]`),
    ].filter((one) => !element.contains(one) && one.getClientRects().length > 0);
    const handle = next.find((one) => one.matches('[data-slot=resizable-handle]'));
    (handle ?? next.at(0))?.focus({ preventScroll: true });
  }, [isGone]);

  return panel;
};

/** A white sheet in the frame. With `panel` it has a size of its own, without it takes the room that
 *  is left. */
export function ResizablePanel({
  className,
  minSize = 160,
  panel,
  ...props
}: React.ComponentProps<'div'> & {
  /** What `useResizablePanel` returns. */
  panel?: ResizablePanelState;
  /** The least it needs, in px, when it takes the room that is left. */
  minSize?: number;
}): React.ReactElement {
  const { isStacked, orientation } = useContext(GroupContext);
  const isGone = panel?.isCollapsed === true && panel.limits.collapsed === 0;
  const isCollapsed = panel?.isCollapsed === true && (isGone || !isStacked);
  const isOnItsWay = panel?.motion === 'run' || panel?.motion === 'snap';
  const ref = useFocusOnLeave(isGone);

  return (
    <div
      className={cn(
        'group/resizable-panel relative flex flex-col overflow-hidden rounded-xl border bg-background bg-clip-padding shadow-xs/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
        'has-[>*>[data-slot=resizable-container]]:overflow-visible has-[>*>[data-slot=resizable-container]]:rounded-none has-[>*>[data-slot=resizable-container]]:border-0 has-[>*>[data-slot=resizable-container]]:bg-transparent has-[>*>[data-slot=resizable-container]]:shadow-none has-[>*>[data-slot=resizable-container]]:before:hidden',
        (panel === undefined ? restOfRoom : ownSize)[orientation],
        panel !== undefined &&
          panel.motion !== 'free' &&
          'transition-[flex-grow,flex-basis,visibility] duration-200 ease-out motion-reduce:duration-1',
        isGone && 'invisible',
        isGone && orientation === 'horizontal' && '@max-lg/resizable:hidden'
      )}
      data-collapsed={isCollapsed ? '' : undefined}
      data-sized={panel === undefined ? undefined : ''}
      data-slot="resizable-panel"
      id={panel?.id}
      onTransitionEnd={({ currentTarget, target }) => target === currentTarget && panel?.arrive()}
      ref={ref}
      style={styleOf(panel, minSize) as React.CSSProperties}
    >
      <div
        className={cn(
          'flex min-h-0 min-w-0 flex-1 flex-col',
          // A panel that goes away or comes back is covered and uncovered. Its words stay in place.
          panel?.limits.collapsed === 0 && (isGone || isOnItsWay) && fullSize[orientation],
          className
        )}
        data-slot="resizable-content"
        {...props}
      />
    </div>
  );
}

const directions: Record<Orientation, Record<string, number>> = {
  horizontal: { ArrowLeft: -1, ArrowRight: 1 },
  vertical: { ArrowDown: 1, ArrowUp: -1 },
};

const sizeOf = (element: Element, orientation: Orientation) => {
  const { height, width } = element.getBoundingClientRect();
  return orientation === 'horizontal' ? width : height;
};

const leastOf = (element: Element, orientation: Orientation) => {
  const { minHeight, minWidth } = getComputedStyle(element);
  return Number.parseFloat(orientation === 'horizontal' ? minWidth : minHeight) || 0;
};

// How far the panels that take the rest of the room can still give way.
const roomIn = (panel: Element, orientation: Orientation) =>
  [...(panel.parentElement?.children ?? [])]
    .filter((one) => one.matches('[data-slot=resizable-panel]:not([data-sized])'))
    .map((one) => sizeOf(one, orientation) - leastOf(one, orientation))
    .reduce((sum, room) => sum + Math.max(0, room), 0);

/** What the page says about a panel right now: its real size, how large it can get here, and which
 *  way it grows when the handle moves to the right or down. */
const look = (handle: Element, panel: ResizablePanelState, orientation: Orientation) => {
  const element = document.getElementById(panel.id);
  if (element === null) return undefined;
  const size = sizeOf(element, orientation);
  const isFirst = handle.compareDocumentPosition(element) === Node.DOCUMENT_POSITION_PRECEDING;
  const isMirrored = orientation === 'horizontal' && getComputedStyle(handle).direction === 'rtl';
  const max = Math.min(panel.limits.max, size + roomIn(element, orientation));
  // While the panel still runs to its size, the next press counts from where it is going.
  const isRunning = element.getAnimations().length > 0;
  const own = panel.isCollapsed || isRunning ? panel.size : size;

  return {
    limits: { ...panel.limits, max: Math.round(max) },
    place: { isCollapsed: panel.isCollapsed, size: own },
    sign: isFirst === isMirrored ? -1 : 1,
    size,
  };
};

type Sight = NonNullable<ReturnType<typeof look>>;
type Pull = Sight & { from: number; last: PanelPlace };

/** Follows the pointer from the moment people take hold until they let go. */
const usePull = (panel: ResizablePanelState, orientation: Orientation) => {
  const pull = useRef<Pull | null>(null);
  const at = ({ clientX, clientY }: React.PointerEvent) =>
    orientation === 'horizontal' ? clientX : clientY;

  return {
    isPulled: panel.motion === 'free' || panel.motion === 'snap',
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      const sight = look(event.currentTarget, panel, orientation);
      if (event.button !== 0 || sight === undefined) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      pull.current = { ...sight, from: at(event), last: sight.place };
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (pull.current === null) return;
      const { from, last, limits, place, sign, size } = pull.current;
      const next = placeAt(size + (at(event) - from) * sign, place, limits);
      if (next.size === last.size && next.isCollapsed === last.isCollapsed) return;
      pull.current = { ...pull.current, last: next };
      panel.follow(next, last);
    },
    /** Lets go. With Escape the panel goes back to where it was. */
    letGo: (isCancelled = false) => {
      const { last, place } = pull.current ?? {};
      pull.current = null;
      if (last === undefined || place === undefined || last === place) return false;
      panel.settle(isCancelled ? place : last);
      return true;
    },
  };
};

const handles: Record<Orientation, string> = {
  horizontal:
    'hidden h-auto w-2.5 cursor-col-resize before:h-7 before:w-1 after:inset-y-0 data-pulled:before:h-10 pointer-coarse:after:-inset-x-3 @lg/resizable:flex',
  vertical:
    'flex h-2.5 w-auto cursor-row-resize before:h-1 before:w-7 after:inset-x-0 data-pulled:before:w-10 pointer-coarse:after:-inset-y-3',
};

/** The grip in the gap between two panels. People pull it, press the arrow keys, or press it twice to
 *  go back to the size at the start. */
export function ResizableHandle({
  className,
  disabled = false,
  panel,
  ...props
}: React.ComponentProps<'hr'> & {
  /** The panel that it moves, the one right before or after it. */
  panel: ResizablePanelState;
  disabled?: boolean;
}): React.ReactElement {
  const { orientation } = useContext(GroupContext);
  const { isPulled, letGo, ...pull } = usePull(panel, orientation);
  const [sight, setSight] = useState<Sight>();
  const { limits, size } = panel;
  const now = panel.isCollapsed ? limits.collapsed : (size ?? sight?.size);
  const max = sight?.limits.max ?? limits.max;

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const here = look(event.currentTarget, panel, orientation);
    if (here === undefined) return;
    const step = event.shiftKey ? 64 : 16;
    const by = (directions[orientation][event.key] ?? 0) * here.sign * step;
    const next = placeAfterKey(event.key, by, here.place, here.limits);
    const isCancelled = event.key === 'Escape' && letGo(true);
    if (next === undefined && !isCancelled) return;
    event.preventDefault();
    event.stopPropagation();
    if (next !== undefined) panel.settle(next);
  };

  return (
    // A separator that moves is a control, which the rule does not know.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <hr
      aria-controls={panel.id}
      aria-disabled={disabled || undefined}
      aria-label="Resize"
      aria-orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
      aria-valuemax={Number.isFinite(max) ? max : undefined}
      aria-valuemin={limits.collapsed ?? limits.min}
      aria-valuenow={now === undefined ? undefined : Math.round(now)}
      aria-valuetext={now === undefined ? undefined : `${Math.round(now)} px`}
      className={cn(
        // The grip is drawn before it. After it lies the place to take hold of, wider for a finger.
        'relative z-10 m-0 shrink-0 touch-none select-none items-center justify-center overflow-visible border-0 outline-none after:absolute',
        'before:rounded-full before:bg-foreground/20 before:transition-[width,height,background-color] before:duration-150 hover:before:bg-foreground/40 focus-visible:before:outline-2 focus-visible:before:outline-ring focus-visible:before:outline-offset-2 data-pulled:before:bg-foreground motion-reduce:before:transition-none',
        handles[orientation],
        disabled && 'pointer-events-none before:opacity-40',
        className
      )}
      data-orientation={orientation}
      data-pulled={isPulled ? '' : undefined}
      data-slot="resizable-handle"
      tabIndex={disabled ? -1 : 0}
      {...pull}
      onDoubleClick={panel.reset}
      onFocus={({ currentTarget }) => setSight(look(currentTarget, panel, orientation))}
      onKeyDown={onKeyDown}
      onLostPointerCapture={() => letGo()}
      {...props}
    />
  );
}
