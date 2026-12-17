'use client';

import { cn } from 'cn';
import type React from 'react';
import { createContext, useContext } from 'react';

type TimelineState = 'done' | 'current' | 'next' | 'failed';

const TimelineContext = createContext<number | undefined>(undefined);
const TimelineItemContext = createContext<TimelineState>('done');

// Left to right only where there is room for it. In a narrow place it runs from top to bottom.
export function Timeline({
  className,
  orientation = 'vertical',
  value,
  ...props
}: React.ComponentProps<'ol'> & {
  orientation?: 'vertical' | 'horizontal';
  /** The step that is on now. The ones before it are done, the ones after it come next. */
  value?: number;
}): React.ReactElement {
  return (
    <TimelineContext value={value}>
      <div className="@container/timeline w-full min-w-0" data-slot="timeline-container">
        <ol
          className={cn(
            'group/timeline flex flex-col text-base sm:text-sm',
            '@md/timeline:data-[orientation=horizontal]:flex-row',
            className
          )}
          data-orientation={orientation}
          data-slot="timeline"
          {...props}
        />
      </div>
    </TimelineContext>
  );
}

const stateAt = (step?: number, value?: number): TimelineState => {
  if (step === undefined || value === undefined || step < value) return 'done';
  return step === value ? 'current' : 'next';
};

export function TimelineItem({
  className,
  state,
  step,
  ...props
}: React.ComponentProps<'li'> & {
  /** Without it the state comes from `step` and the `value` of the timeline. */
  state?: TimelineState;
  step?: number;
}): React.ReactElement {
  const value = useContext(TimelineContext);
  const now = state ?? stateAt(step, value);

  return (
    <TimelineItemContext value={now}>
      <li
        aria-current={now === 'current' ? 'step' : undefined}
        className={cn(
          'group/timeline-item flex min-w-0 gap-3',
          '@md/timeline:group-data-[orientation=horizontal]/timeline:flex-1 @md/timeline:group-data-[orientation=horizontal]/timeline:flex-col @md/timeline:group-data-[orientation=horizontal]/timeline:gap-2',
          // A time before the marker stands in a lane of its own.
          '*:data-[slot=timeline-time]:w-12 *:data-[slot=timeline-time]:text-end',
          className
        )}
        data-slot="timeline-item"
        data-state={now}
        {...props}
      />
    </TimelineItemContext>
  );
}

const stateWords: Record<TimelineState, string> = {
  current: 'Now:',
  done: '',
  failed: 'Failed:',
  next: 'Not yet:',
};

const dots: Record<TimelineState, string> = {
  current: 'size-3 border-3 border-primary bg-background',
  done: 'size-2 bg-primary',
  failed: 'size-2 bg-destructive',
  next: 'size-2.5 border-[1.5px] border-foreground/24 bg-background',
};

const plates: Record<TimelineState, string> = {
  current: 'bg-primary text-primary-foreground',
  done: 'bg-foreground/5 text-foreground/80',
  failed: 'bg-destructive/8 text-destructive-foreground dark:bg-destructive/16',
  next: 'border border-foreground/24 border-dashed text-muted-foreground',
};

/** The sign of an event, and the line that leads to the next one. */
export function TimelineMarker({
  children,
  className,
  stateText,
  ...props
}: React.ComponentProps<'div'> & {
  /** What a screen reader says before the event. Write it in your language. */
  stateText?: string;
}): React.ReactElement {
  const state = useContext(TimelineItemContext);
  const isDot = children === undefined;
  const words = stateText ?? stateWords[state];

  return (
    <div
      className={cn(
        'peer/timeline-marker flex shrink-0 flex-col items-center gap-1',
        '@md/timeline:group-data-[orientation=horizontal]/timeline:flex-row',
        isDot ? 'w-5' : 'w-7',
        '@md/timeline:group-data-[orientation=horizontal]/timeline:w-auto @md/timeline:group-data-[orientation=horizontal]/timeline:pe-1',
        className
      )}
      data-slot="timeline-marker"
      data-with={isDot ? 'dot' : 'plate'}
      {...props}
    >
      {words !== '' && <span className="sr-only">{words}</span>}
      {isDot ? (
        <span
          aria-hidden="true"
          className="flex size-5 shrink-0 items-center justify-center @md/timeline:group-data-[orientation=horizontal]/timeline:w-3"
        >
          <span className={cn('rounded-full', dots[state])} />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'flex size-7 shrink-0 items-center justify-center rounded-full *:data-[slot=avatar]:size-full *:data-[slot=avatar]:bg-background *:data-[slot=avatar]:text-[0.6875rem] *:[svg]:size-3.5',
            plates[state]
          )}
        >
          {children}
        </span>
      )}
      <span
        aria-hidden="true"
        className={cn(
          'min-h-2 w-[1.5px] flex-1 rounded-full bg-foreground/12 group-last/timeline-item:hidden',
          '@md/timeline:group-data-[orientation=horizontal]/timeline:h-[1.5px] @md/timeline:group-data-[orientation=horizontal]/timeline:min-h-0',
          isDot && state === 'done' && 'bg-primary/32'
        )}
        data-slot="timeline-line"
      />
    </div>
  );
}

export function TimelineContent({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-2 pb-6 group-last/timeline-item:pb-0 peer-data-[with=plate]/timeline-marker:pt-1',
        '@md/timeline:group-data-[orientation=horizontal]/timeline:pe-3 @md/timeline:group-data-[orientation=horizontal]/timeline:pt-0 @md/timeline:group-data-[orientation=horizontal]/timeline:pb-0',
        className
      )}
      data-slot="timeline-content"
      {...props}
    />
  );
}

/** The title and the time on one line. Where they do not fit, the time goes under the title. */
export function TimelineHeader({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'flex flex-wrap items-baseline gap-x-3 *:data-[slot=timeline-title]:flex-[1_1_9rem]',
        className
      )}
      data-slot="timeline-header"
      {...props}
    />
  );
}

export function TimelineTitle({
  className,
  ...props
}: React.ComponentProps<'p'>): React.ReactElement {
  return (
    <p
      className={cn(
        'min-w-0 font-medium leading-5 group-data-[state=current]/timeline-item:font-semibold group-data-[state=next]/timeline-item:text-muted-foreground',
        className
      )}
      data-slot="timeline-title"
      {...props}
    />
  );
}

/** Pass `dateTime` when the moment is known exactly. */
export function TimelineTime({
  className,
  dateTime,
  ...props
}: React.ComponentProps<'time'>): React.ReactElement {
  const shared = {
    className: cn(
      'shrink-0 text-muted-foreground text-sm tabular-nums leading-5 sm:text-[0.8125rem]/5',
      className
    ),
    'data-slot': 'timeline-time',
  };
  return dateTime === undefined ? (
    <span {...shared} {...props} />
  ) : (
    <time {...shared} dateTime={dateTime} {...props} />
  );
}

export function TimelineNote({
  className,
  ...props
}: React.ComponentProps<'p'>): React.ReactElement {
  return (
    <p
      className={cn(
        '-mt-2 text-muted-foreground text-sm sm:text-[0.8125rem]/4.5 group-data-[state=failed]/timeline-item:text-destructive-foreground',
        className
      )}
      data-slot="timeline-note"
      {...props}
    />
  );
}
