'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const people = {
  TC: {
    name: 'Tim Collins',
    avatar: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    visit: 'bg-jade-500/16 text-jade-700 dark:bg-jade-400/20 dark:text-jade-300',
  },
  AK: {
    name: 'Anton Klymko',
    avatar: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    visit: 'bg-citron-400/24 text-citron-700 dark:bg-citron-300/20 dark:text-citron-300',
  },
};

type Person = keyof typeof people;
type Visit = { what: string; where: string; who: Person; start: number; end: number };
type Day = { name: string; date: number; visits: readonly Visit[] };

// Hours as numbers, so 9.5 is half past nine.
const week: readonly Day[] = [
  {
    name: 'Mon',
    date: 14,
    visits: [{ what: 'Build a rack', where: 'Dublin', who: 'AK', start: 9, end: 12 }],
  },
  {
    name: 'Tue',
    date: 15,
    visits: [{ what: 'New laptops', where: 'Dublin', who: 'TC', start: 13, end: 15 }],
  },
  {
    name: 'Wed',
    date: 16,
    visits: [{ what: 'Move a rack', where: 'Leeds', who: 'AK', start: 10, end: 15 }],
  },
  {
    name: 'Thu',
    date: 17,
    visits: [
      { what: 'Fit a firewall', where: 'Cork', who: 'TC', start: 9.5, end: 10.75 },
      { what: 'Test a rack', where: 'Cork', who: 'TC', start: 11, end: 12.5 },
      { what: 'Swap a disk', where: 'Cork', who: 'TC', start: 13, end: 14.5 },
    ],
  },
  {
    name: 'Fri',
    date: 18,
    visits: [
      { what: 'Fetch laptops', where: 'Dublin', who: 'TC', start: 9, end: 11 },
      { what: 'Check the power', where: 'Bristol', who: 'AK', start: 13, end: 16 },
    ],
  },
];

const today = 15;
const hours = [10, 12, 14, 16];

// Monday to Friday of five weeks. Day 0 is 30 November and day 32 is 1 January.
const monthDays = Array.from({ length: 25 }, (_, place) => Math.floor(place / 5) * 7 + (place % 5));
const otherMonths: Partial<Record<number, string>> = { 0: '30 Nov', 32: '1 Jan' };
// One entry per visit, so a day with three visits stands here three times.
const visitDays = [1, 2, 2, 4, 7, 7, 9, 10, 10, 11, 14, 15, 16, 17, 17, 17, 18, 18, 21, 21, 22, 23];

const clock = (hour: number) => `${Math.floor(hour)}:${String((hour % 1) * 60).padStart(2, '0')}`;
const fromNine = (hour: number) => `${(hour - 9) * 2 + 2.25}rem`;

const VisitBlock = ({ visit, timeClass }: { visit: Visit; timeClass: string }) => {
  const { what, where, who, start, end } = visit;
  const { name, visit: color } = people[who];

  return (
    <li
      className={`rounded-md px-2 py-0.75 text-xs leading-4 @xl:absolute @xl:inset-x-1 @xl:top-(--top) @xl:h-(--height) ${color}`}
      style={
        { '--top': fromNine(start), '--height': `${(end - start) * 2 - 0.125}rem` } as CSSProperties
      }
    >
      <p className="font-medium">{what}</p>
      <p className="flex justify-between gap-1">
        <span>
          {where}
          <span className={timeClass}>
            , {clock(start)} – {clock(end)}
          </span>
        </span>
        <span aria-hidden="true">{who}</span>
        <span className="sr-only">, {name}</span>
      </p>
    </li>
  );
};

const DayColumn = ({ day, timeClass }: { day: Day; timeClass: string }) => (
  <li className="flex min-w-0 flex-1 flex-col @max-xl:flex-none @max-xl:flex-row @max-xl:gap-2 @max-xl:border-t @max-xl:px-2.5 @max-xl:py-1.5 @max-xl:first:border-t-0">
    <p
      className={`text-xs leading-9.5 @xl:h-9.5 @xl:border-b @xl:px-3 @max-xl:w-12 @max-xl:leading-5.5 ${day.date === today ? 'font-semibold' : 'text-muted-foreground'}`}
    >
      {day.name} {day.date}
    </p>
    <ul className="relative flex flex-1 flex-col gap-1 @xl:border-s">
      {day.visits.map((visit) => (
        <VisitBlock key={visit.what} timeClass={timeClass} visit={visit} />
      ))}
    </ul>
  </li>
);

const Hours = () => (
  <div aria-hidden="true" className="flex w-12 flex-col @max-xl:hidden">
    <div className="h-9.5 border-b" />
    <div className="relative flex-1">
      {hours.map((hour) => (
        <p
          className="absolute inset-x-0 -translate-y-1/2 pe-2 text-end text-[.6875rem] text-muted-foreground leading-4 tabular-nums"
          key={hour}
          style={{ top: fromNine(hour) }}
        >
          {clock(hour)}
        </p>
      ))}
    </div>
  </div>
);

const DaysView = ({ days, timeClass }: { days: readonly Day[]; timeClass: string }) => (
  <div className="flex flex-1">
    <Hours />
    <ul className="flex min-w-0 flex-1 @max-xl:flex-col">
      {days.map((day) => (
        <DayColumn day={day} key={day.date} timeClass={timeClass} />
      ))}
    </ul>
  </div>
);

const MonthDay = ({ day }: { day: number }) => {
  const visits = visitDays.filter((visitDay) => visitDay === day).length;

  return (
    <li
      aria-current={day === today ? 'date' : undefined}
      className="flex flex-col items-start gap-1 whitespace-nowrap border-s border-t px-2 py-1.5 text-muted-foreground text-xs leading-4 aria-[current=date]:font-semibold aria-[current=date]:text-foreground nth-[5n+1]:border-s-0 @max-md:px-1"
    >
      {otherMonths[day] ?? day}
      {visits > 0 && (
        <span className="rounded-sm bg-muted px-1.5 py-0.5 font-medium text-foreground">
          {visits}
          <span className="@max-md:sr-only">{visits === 1 ? ' visit' : ' visits'}</span>
        </span>
      )}
    </li>
  );
};

const MonthView = () => (
  <div className="flex flex-1 flex-col">
    <div aria-hidden="true" className="grid grid-cols-5">
      {week.map(({ name }) => (
        <p className="px-2 text-muted-foreground text-xs leading-9.5 @max-md:px-1" key={name}>
          {name}
        </p>
      ))}
    </div>
    <ol aria-label="December" className="grid flex-1 auto-rows-fr grid-cols-5">
      {monthDays.map((day) => (
        <MonthDay day={day} key={day} />
      ))}
    </ol>
  </div>
);

// A day has room for the time next to the place. In a week the hours on the left say it.
const views = {
  day: {
    name: 'Day',
    when: 'Tue, 15 December',
    content: <DaysView days={week.filter(({ date }) => date === today)} timeClass="" />,
  },
  week: {
    name: 'Week',
    when: '14 – 18 December',
    content: <DaysView days={week} timeClass="@xl:sr-only" />,
  },
  month: { name: 'Month', when: 'December', content: <MonthView /> },
};

type View = keyof typeof views;

const ViewControl = ({ view, onChange }: { view: View; onChange: (view: View) => void }) => (
  <SegmentedControl
    aria-label="View"
    className="@max-md:w-full"
    render={<RadioGroupPrimitive onValueChange={(value) => onChange(value as View)} value={view} />}
    size="sm"
  >
    {Object.entries(views).map(([id, { name }]) => (
      <SegmentedControlItem
        className="@max-md:flex-1"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export function SegmentedControl10() {
  const [view, setView] = useState<View>('week');
  const { when, content } = views[view];

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-3 py-0 ps-4 pe-2 @max-md:h-auto @max-md:flex-col @max-md:items-stretch @max-md:gap-2 @max-md:px-3 @max-md:py-2.5">
        <div className="flex flex-1 items-center gap-2">
          <FrameTitle>Visits</FrameTitle>
          <p aria-live="polite" className="flex-1 text-muted-foreground text-sm">
            {when}
          </p>
          <div aria-hidden="true" className="flex gap-1.5">
            {Object.entries(people).map(([initials, { avatar }]) => (
              <Avatar className="[--avatar-size:--spacing(6)]" key={initials}>
                <AvatarFallback className={`text-[.625rem] ${avatar}`}>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
        <ViewControl onChange={setView} view={view} />
      </FrameHeader>
      <FramePanel className="flex h-82 flex-col overflow-hidden p-0 @max-xl:h-102">
        {content}
      </FramePanel>
    </Frame>
  );
}
