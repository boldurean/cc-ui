'use client';

import { cn } from 'cn';
import { CheckIcon, XIcon } from 'lucide-react';
import type React from 'react';
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';

export type StepperState = 'done' | 'current' | 'next' | 'failed';
type Orientation = 'horizontal' | 'vertical';

type CanOpen = (step: number, state: StepperState) => boolean;

type StepperValue = {
  value: number;
  reached: number;
  orientation: Orientation;
  onValueChange?: (step: number) => void;
  canOpen: CanOpen;
};

type ItemValue = { step: number; state: StepperState; isCurrent: boolean; titleId: string };

const StepperContext = createContext<StepperValue>({
  canOpen: () => false,
  orientation: 'horizontal',
  reached: 1,
  value: 1,
});
const StepperItemContext = createContext<ItemValue>({
  isCurrent: false,
  state: 'next',
  step: 1,
  titleId: '',
});

/** Where people are, and how far they got. Those are two things as soon as they go back. */
export const useSteps = (first = 1) => {
  const [{ reached, step }, setPlace] = useState({ reached: first, step: first });

  return {
    step,
    reached,
    goTo: (next: number) =>
      setPlace((place) => ({ reached: Math.max(place.reached, next), step: next })),
    restart: () => setPlace({ reached: 1, step: 1 }),
  };
};

export type StepperProps = React.ComponentProps<'ol'> & {
  /** The step people are at, counted from 1. */
  value: number;
  /** The furthest step they got to. The ones before it stay done when people go back. */
  reached?: number;
  /** Called when people press a step. Without it the steps are only there to be read. */
  onValueChange?: (step: number) => void;
  /** Which steps people may press. On its own: the ones they got to, and the ones that went wrong. */
  canOpen?: CanOpen;
  orientation?: Orientation;
};

export function Stepper({
  className,
  onValueChange,
  orientation = 'horizontal',
  reached = 1,
  value,
  canOpen = (step, state) => step <= Math.max(reached, value) || state === 'failed',
  ...props
}: StepperProps): React.ReactElement {
  return (
    <StepperContext
      value={{
        canOpen,
        onValueChange,
        orientation,
        reached: Math.max(reached, value),
        value,
      }}
    >
      <div className="@container/stepper w-full min-w-0" data-slot="stepper-container">
        <ol
          className={cn(
            'flex w-full text-base sm:text-sm',
            orientation === 'vertical' ? 'flex-col' : 'items-center gap-2',
            className
          )}
          data-orientation={orientation}
          data-slot="stepper"
          {...props}
        />
      </div>
    </StepperContext>
  );
}

const stateAt = (step: number, value: number, reached: number): StepperState => {
  if (step === value) return 'current';
  return step < reached ? 'done' : 'next';
};

const items: Record<Orientation, string> = {
  horizontal: 'items-center gap-2 not-last:flex-auto',
  vertical: 'flex-wrap items-start gap-x-2 not-last:pb-5',
};

const lines: Record<Orientation, string> = {
  horizontal: 'h-[1.5px] min-w-1 flex-1',
  vertical: 'absolute start-[11.25px] top-7 bottom-1 w-[1.5px]',
};

const empty: Record<Orientation, string> = { horizontal: 'scale-x-0', vertical: 'scale-y-0' };

/** One step, and the line that leads to the next one. */
export function StepperItem({
  children,
  className,
  state,
  step,
  ...props
}: React.ComponentProps<'li'> & {
  /** Its number, counted from 1. */
  step: number;
  /** Without it the state comes from `step` and the `value` of the stepper. */
  state?: StepperState;
}): React.ReactElement {
  const { orientation, reached, value } = useContext(StepperContext);
  const titleId = useId();
  const now = state ?? stateAt(step, value, reached);
  const isCurrent = step === value;

  return (
    <StepperItemContext value={{ isCurrent, state: now, step, titleId }}>
      <li
        className={cn('group/stepper-item relative flex min-w-0', items[orientation], className)}
        data-current={isCurrent ? '' : undefined}
        data-slot="stepper-item"
        data-state={now}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className={cn(
            'overflow-hidden rounded-full bg-foreground/12 group-last/stepper-item:hidden',
            lines[orientation]
          )}
          data-slot="stepper-line"
        >
          <span
            className={cn(
              'block size-full origin-top-left bg-jade-600 transition-transform duration-300 ease-out motion-reduce:transition-none rtl:origin-top-right',
              now !== 'done' && empty[orientation]
            )}
          />
        </span>
      </li>
    </StepperItemContext>
  );
}

const triggers: Record<Orientation, string> = {
  horizontal: 'items-center gap-2',
  vertical: 'flex-1 items-start gap-3',
};

/** The marker and the words. A button when people may go to this step, plain words when they only
 *  read it. */
export function StepperTrigger({
  className,
  ...props
}: Omit<React.HTMLAttributes<HTMLElement>, 'onClick'>): React.ReactElement {
  const { canOpen, onValueChange, orientation } = useContext(StepperContext);
  const { isCurrent, state, step } = useContext(StepperItemContext);
  const shared = {
    'aria-current': isCurrent ? ('step' as const) : undefined,
    className: cn('flex min-w-0 text-start', triggers[orientation], className),
    'data-slot': 'stepper-trigger',
  };
  if (onValueChange === undefined) return <div {...shared} {...props} />;

  return (
    <button
      {...shared}
      className={cn(
        'relative rounded-md outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-3',
        'pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:h-11 pointer-coarse:after:-translate-y-1/2',
        !isCurrent &&
          'enabled:cursor-pointer enabled:hover:*:data-[slot=stepper-marker]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--foreground)_10%,transparent)]',
        shared.className
      )}
      disabled={!isCurrent && !canOpen(step, state)}
      onClick={() => isCurrent || onValueChange(step)}
      type="button"
      {...props}
    />
  );
}

const stateWords: Record<StepperState, string> = {
  current: '',
  done: 'Done:',
  failed: 'Problem:',
  next: 'Not yet:',
};

const plates: Record<StepperState, string> = {
  current:
    'border-foreground/12 bg-background text-foreground shadow-[0_1px_3px_--theme(--color-black/12%)] dark:border-foreground/24 dark:bg-foreground/16',
  done: 'border-jade-600 bg-jade-600 text-white',
  failed: 'border-destructive bg-destructive text-white',
  next: 'border-transparent text-muted-foreground',
};

type SignProps = { isShown: boolean; children: React.ReactNode };

// All three signs stand in the marker, so one can turn into the other.
const Sign = ({ isShown, children }: SignProps) => (
  <span
    className={cn(
      'absolute inset-0 flex items-center justify-center transition-[scale,opacity] duration-200 ease-out motion-reduce:transition-none',
      !isShown && 'scale-50 opacity-0'
    )}
  >
    {children}
  </span>
);

// {isOpen && <Icon />} gives false, which is nothing to show either.
const isNothing = (children: React.ReactNode) =>
  children === undefined || children === null || children === false || children === '';

/** The sign of a step: a number, on a white plate for the current one, a tick when it is done and a
 *  cross when something is wrong. */
export function StepperMarker({
  children,
  className,
  stateText,
  ...props
}: React.ComponentProps<'span'> & {
  /** What a screen reader says before the title. Write it in your language. */
  stateText?: string;
}): React.ReactElement {
  const { state, step } = useContext(StepperItemContext);
  const words = stateText ?? stateWords[state];

  return (
    <span
      className={cn(
        'relative flex size-6 shrink-0 items-center justify-center rounded-full border font-semibold text-[0.8125rem] tabular-nums transition-[color,background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:stroke-[2.5]',
        plates[state],
        className
      )}
      data-slot="stepper-marker"
      {...props}
    >
      {words !== '' && <span className="sr-only">{words}</span>}
      <span aria-hidden="true" className="contents">
        {isNothing(children) ? (
          <>
            <Sign isShown={state === 'current' || state === 'next'}>{step}</Sign>
            <Sign isShown={state === 'done'}>
              <CheckIcon />
            </Sign>
            <Sign isShown={state === 'failed'}>
              <XIcon />
            </Sign>
          </>
        ) : (
          children
        )}
      </span>
    </span>
  );
}

/** The title and the note, one above the other. */
export function StepperContent({
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  const { orientation } = useContext(StepperContext);
  return (
    <span
      className={cn(
        'flex min-w-0 flex-col',
        // As tall as the sign beside it, so a note adds its whole height from the first pixel on.
        orientation === 'vertical' && 'flex-1 py-0.5',
        className
      )}
      data-slot="stepper-content"
      {...props}
    />
  );
}

// From left to right and in a narrow place, only the step people are at keeps its words. The others
// stay there for screen readers.
const useFit = () => {
  const { orientation } = useContext(StepperContext);
  const { isCurrent } = useContext(StepperItemContext);
  return orientation === 'horizontal' && ['truncate', !isCurrent && '@max-md/stepper:sr-only'];
};

export function StepperTitle({
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  const { titleId } = useContext(StepperItemContext);
  return (
    <span
      className={cn(
        'min-w-0 font-medium leading-5 group-data-current/stepper-item:font-semibold group-data-[state=failed]/stepper-item:text-destructive-foreground group-data-[state=next]/stepper-item:text-muted-foreground',
        useFit(),
        className
      )}
      data-slot="stepper-title"
      id={titleId}
      {...props}
    />
  );
}

// Everything in a step that opens or closes does it in one rhythm. So one part takes exactly the
// height that another one gives up, and the whole goes straight to its new height.
const foldClassName = (isOpen: boolean) =>
  cn(
    'grid grid-cols-[minmax(0,1fr)] duration-200 motion-reduce:transition-none',
    isOpen
      ? 'grid-rows-[1fr] transition-[grid-template-rows]'
      : 'invisible grid-rows-[0fr] transition-[grid-template-rows,visibility]'
  );

/** A quiet line under the title: what was picked, or what is missing. With nothing in it, it folds
 *  away. */
export function StepperNote({
  children,
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  const { orientation } = useContext(StepperContext);
  const isOpen = !isNothing(children);
  // The words stay until the line has closed.
  const [words, setWords] = useState(children);
  if (isOpen && words !== children) setWords(children);

  return (
    <span
      className={cn(
        'min-w-0 text-muted-foreground text-sm group-data-[state=failed]/stepper-item:text-destructive-foreground sm:text-[0.8125rem]/4.5',
        foldClassName(isOpen),
        useFit(),
        className
      )}
      data-slot="stepper-note"
      {...props}
    >
      <span
        className={cn(
          'min-h-0 overflow-hidden text-ellipsis',
          orientation === 'vertical' && '-mt-0.5'
        )}
      >
        {isOpen ? children : words}
      </span>
    </span>
  );
}

// The button that was pressed goes away together with its step. The focus moves on to the step that
// opens, so people with a keyboard or a screen reader do not land at the top of the page.
const useFocusOnOpen = (isOpen: boolean) => {
  const panel = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(isOpen);

  useEffect(() => {
    const hasOpened = isOpen && !wasOpen.current;
    wasOpen.current = isOpen;
    const active = document.activeElement;
    const left = active?.closest('[data-slot=stepper-panel]');
    const isLost = active === document.body || (left !== null && left !== panel.current);
    if (hasOpened && isLost) panel.current?.focus({ preventScroll: true });
  }, [isOpen]);

  return panel;
};

/** What people do in this step, right below its title. It is open while they are at it. What they
 *  typed stays when it closes. */
export function StepperPanel({
  children,
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const { isCurrent, titleId } = useContext(StepperItemContext);
  const panel = useFocusOnOpen(isCurrent);
  const showWhole = (event: React.TransitionEvent<HTMLDivElement>) => {
    const { currentTarget, target } = event;
    if (target !== currentTarget || document.activeElement !== currentTarget) return;
    currentTarget.closest('li')?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <section
      aria-labelledby={titleId}
      className={cn('-me-1 basis-full ps-8 outline-none', foldClassName(isCurrent))}
      data-open={isCurrent ? '' : undefined}
      data-slot="stepper-panel"
      inert={!isCurrent}
      onTransitionEnd={showWhole}
      ref={panel}
      tabIndex={-1}
    >
      <div className="min-h-0 overflow-hidden">
        {/* The air at the sides is for the ring of a field, which the closing panel would cut off. */}
        <div className={cn('px-1 pt-3 pb-1', className)} {...props}>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Where people are, in words: Step 3 of 4. Screen readers hear it when the step changes. */
export function StepperStatus({
  className,
  ...props
}: React.ComponentProps<'p'>): React.ReactElement {
  return (
    <p
      aria-live="polite"
      className={cn('text-muted-foreground text-sm tabular-nums', className)}
      data-slot="stepper-status"
      {...props}
    />
  );
}
