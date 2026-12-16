'use client';

import { useEffect, useRef } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const opens = 8;
const closes = 18;
const now = 11.5;
const hourWidth = 96;
const edge = 24;

const hours = Array.from({ length: closes - opens + 1 }, (_, step) => opens + step);
const placeOf = (hour: number) => (hour - opens) * hourWidth + edge;
const laneWidth = placeOf(closes) + edge;
const clock = (hour: number) => `${Math.floor(hour)}:${hour % 1 === 0 ? '00' : '30'}`;

const team = [
  {
    first: 'Vasilii',
    last: 'Boldurean',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    jobs: [
      { name: 'Site walk', from: 8.5, to: 9.5 },
      { name: 'Rack review', from: 10, to: 11 },
      { name: 'Plan for 2027', from: 13, to: 14.5 },
    ],
  },
  {
    first: 'Tim',
    last: 'Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    jobs: [
      { name: 'Swap a disk', from: 9, to: 10.5 },
      { name: 'Fit a firewall, rack D1', from: 11, to: 13 },
      { name: 'Label the cables', from: 14, to: 16 },
    ],
  },
  {
    first: 'Michael',
    last: 'Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    jobs: [
      { name: 'Service desk', from: 9, to: 13 },
      { name: 'Check the backups', from: 14, to: 16 },
    ],
  },
  {
    first: 'Fergal',
    last: 'Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    jobs: [
      { name: 'Call with Hartmann', from: 10.5, to: 12 },
      { name: 'Orders', from: 13, to: 14 },
      { name: 'Count the stock', from: 15, to: 17 },
    ],
  },
  {
    first: 'Anthony',
    last: 'Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
    jobs: [
      { name: 'Set up 3 laptops', from: 10, to: 12 },
      { name: 'Service desk', from: 13, to: 16 },
    ],
  },
  {
    first: 'Anton',
    last: 'Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    jobs: [{ name: 'Visit in Cork', from: 10, to: 15 }],
  },
];

// Stays in place and casts a soft shade once the hours go under it.
const firstColumn =
  'sticky start-0 z-10 flex w-(--names) shrink-0 items-center gap-2 bg-background ps-4 after:pointer-events-none after:absolute after:inset-y-0 after:start-full after:w-3 after:bg-linear-to-r after:from-foreground/8 after:to-transparent after:opacity-0 after:transition-opacity in-data-overflow-x-start:after:opacity-100';

const HourLines = () => (
  <div aria-hidden="true" className="absolute start-(--names) top-9 bottom-0">
    {hours.map((hour) => (
      <span
        className="absolute inset-y-0 w-px bg-border"
        key={hour}
        style={{ insetInlineStart: placeOf(hour) }}
      />
    ))}
    <span
      className="absolute -top-2.5 bottom-0 w-0.5 -translate-x-1/2 bg-primary"
      style={{ insetInlineStart: placeOf(now) }}
    />
  </div>
);

const Hours = () => (
  <div
    className="relative h-9 text-muted-foreground text-xs tabular-nums *:absolute *:top-1/2 *:-translate-1/2"
    style={{ width: laneWidth }}
  >
    {hours.map((hour) => (
      <span aria-hidden="true" key={hour} style={{ insetInlineStart: placeOf(hour) }}>
        {clock(hour)}
      </span>
    ))}
    <span
      className="rounded-sm bg-primary px-1.5 font-semibold text-primary-foreground leading-4.5"
      style={{ insetInlineStart: placeOf(now) }}
    >
      <span className="sr-only">Now </span>
      {clock(now)}
    </span>
  </div>
);

const PersonRow = ({ first, last, initials, color, jobs }: (typeof team)[number]) => (
  <li className="flex h-11 border-t">
    <div className={firstColumn}>
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      <p className="font-medium text-sm">
        {first} <span className="@max-md:sr-only">{last}</span>
      </p>
    </div>
    <ul className="relative" style={{ width: laneWidth }}>
      {jobs.map(({ name, from, to }) => (
        <li
          className="absolute inset-y-1.5 flex items-center rounded-md bg-[color-mix(in_srgb,var(--background),var(--foreground)_8%)] px-2 text-sm"
          key={name}
          style={{ insetInlineStart: placeOf(from) + 2, width: (to - from) * hourWidth - 4 }}
        >
          <span className="truncate">{name}</span>
          <span className="sr-only">
            , {clock(from)} to {clock(to)}
          </span>
        </li>
      ))}
    </ul>
  </li>
);

export function ScrollArea9() {
  const viewport = useRef<HTMLDivElement>(null);
  const names = useRef<HTMLDivElement>(null);

  // Opens with the present time in view, a little before the middle.
  useEffect(() => {
    const lane = (viewport.current?.clientWidth ?? 0) - (names.current?.offsetWidth ?? 0);
    viewport.current?.scrollTo({ left: placeOf(now) - lane * 0.4 });
  }, []);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>The team today</FrameTitle>
        <p className="text-muted-foreground text-sm">Tue, 15 December</p>
      </FrameHeader>
      <FramePanel className="p-0">
        {/* Only the far side fades, so the names stay sharp. */}
        <ScrollArea
          className="rounded-[calc(var(--radius-xl)-1px)]"
          overscrollContain
          scrollbarGutter
          scrollFade
          viewportProps={{ className: 'mask-l-from-100%', ref: viewport }}
        >
          <div className="relative w-max [--names:--spacing(44)] @max-md:[--names:--spacing(28)]">
            <HourLines />
            <div className="flex">
              <div className={`${firstColumn} text-muted-foreground text-xs`} ref={names}>
                Name
              </div>
              <Hours />
            </div>
            <ul aria-label="The team today">
              {team.map((person) => (
                <PersonRow key={person.initials} {...person} />
              ))}
            </ul>
          </div>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
