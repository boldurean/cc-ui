'use client';

import { type DayButtonProps, defaultDateLib, labelDayButton } from '@daypicker/react';
import { cn } from 'cn';
import { ChevronLeftIcon, ChevronRightIcon, PlusIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Popover,
  PopoverCreateHandle,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);

const people = {
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
};

type Visit = { who: keyof typeof people; day: Date; time: string; place: string; job: string };

const visits: Visit[] = [
  { who: 'tim', day: new Date(2026, 10, 12), time: '9:00', place: 'Cork', job: 'check the UPS' },
  { who: 'anton', day: new Date(2026, 10, 24), time: '10:00', place: 'Leeds', job: 'lay cables' },
  { who: 'anton', day: new Date(2026, 11, 2), time: '9:00', place: 'Leeds', job: 'fit a switch' },
  { who: 'tim', day: new Date(2026, 11, 8), time: '13:00', place: 'Bristol', job: 'label cables' },
  { who: 'anton', day: new Date(2026, 11, 10), time: '9:00', place: 'Cork', job: 'move a rack' },
  { who: 'tim', day: new Date(2026, 11, 15), time: '14:00', place: 'Cork', job: 'swap a fan' },
  { who: 'anton', day: new Date(2026, 11, 17), time: '9:00', place: 'Leeds', job: 'build a rack' },
  { who: 'tim', day: new Date(2026, 11, 17), time: '13:00', place: 'Bristol', job: 'swap a disk' },
  { who: 'tim', day: new Date(2026, 11, 22), time: '10:00', place: 'Leeds', job: 'fit 4 servers' },
  { who: 'anton', day: new Date(2026, 11, 29), time: '9:00', place: 'Leeds', job: 'test the UPS' },
  { who: 'tim', day: new Date(2027, 0, 7), time: '9:00', place: 'Cork', job: 'fit 2 switches' },
  { who: 'anton', day: new Date(2027, 0, 20), time: '13:00', place: 'Bristol', job: 'lay cables' },
];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const shortWeekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long' });

const visitsOn = (date: Date) => visits.filter(({ day }) => defaultDateLib.isSameDay(day, date));

const countText = (count: number) => {
  if (count === 0) return 'no visits';
  return count === 1 ? '1 visit' : `${count} visits`;
};

const visitDays = PopoverCreateHandle<Date>();

const Person = ({ who, className }: { who: Visit['who']; className?: string }) => (
  <Avatar aria-hidden="true" className={className}>
    <AvatarFallback className={people[who].color}>{people[who].initials}</AvatarFallback>
  </Avatar>
);

// Each day opens the one popover. It takes the focus itself, as the arrow keys move it.
const VisitDay = ({ day, modifiers, children, ...props }: DayButtonProps) => {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (modifiers.focused) button.current?.focus();
  }, [modifiers.focused]);

  return (
    <PopoverTrigger handle={visitDays} payload={day.date} ref={button} {...props}>
      <span className="grid size-6 shrink-0 place-items-center rounded-md in-data-selected:bg-primary in-data-selected:font-semibold in-data-selected:text-primary-foreground">
        {children}
      </span>
      {visitsOn(day.date).map(({ who, place }) => (
        <span className="flex h-5 max-w-full shrink-0 items-center gap-1.5" key={who}>
          <Person
            className={cn('[--avatar-size:--spacing(5)]', modifiers.past && 'opacity-64')}
            who={who}
          />
          <span className="truncate font-medium text-xs @max-xl:hidden">{place}</span>
        </span>
      ))}
    </PopoverTrigger>
  );
};

const DayVisits = ({ date }: { date: Date }) => (
  <div className="flex flex-col gap-3">
    <PopoverTitle className="text-sm leading-5">
      {weekdayFormat.format(date)} {dayFormat.format(date)}
    </PopoverTitle>
    {visitsOn(date).length === 0 && (
      <p className="text-muted-foreground text-sm">No visits on this day</p>
    )}
    <ul className="flex flex-col gap-2.5 empty:hidden">
      {visitsOn(date).map(({ who, place, job, time }) => (
        <li className="flex items-center gap-2.5" key={who}>
          <Person className="[--avatar-size:--spacing(7)]" who={who} />
          <div className="min-w-0 flex-1">
            <p className="font-medium text-sm leading-5">{people[who].name}</p>
            <p className="text-muted-foreground text-xs leading-4">
              {place}, {job}
            </p>
          </div>
          <span className="text-muted-foreground text-sm tabular-nums">{time}</span>
        </li>
      ))}
    </ul>
    {date >= today && (
      <Button className="w-full" variant="outline">
        <PlusIcon aria-hidden="true" />
        Add a visit
      </Button>
    )}
  </div>
);

type MonthBarProps = { month: Date; onMonthChange: (month: Date) => void };

const MonthBar = ({ month, onMonthChange }: MonthBarProps) => {
  const moveBy = (step: number) => onMonthChange(defaultDateLib.addMonths(month, step));

  return (
    <FrameHeader className="h-12 flex-row items-center gap-1 py-0 ps-4 pe-2">
      <FrameTitle aria-live="polite" className="flex-1">
        <span className="@max-sm:sr-only">Visits in </span>
        {monthFormat.format(month)}
        <span className="@max-2xs:sr-only"> {month.getFullYear()}</span>
      </FrameTitle>
      <Button aria-label="Previous month" onClick={() => moveBy(-1)} size="icon-sm" variant="ghost">
        <ChevronLeftIcon aria-hidden="true" />
      </Button>
      <Button onClick={() => onMonthChange(today)} size="sm" variant="outline">
        Today
      </Button>
      <Button aria-label="Next month" onClick={() => moveBy(1)} size="icon-sm" variant="ghost">
        <ChevronRightIcon aria-hidden="true" />
      </Button>
    </FrameHeader>
  );
};

// The calendar without its own caption: one line between the days, and room in each of them.
const roomy = {
  day: 'h-auto w-auto border-s border-t p-0 first:border-s-0',
  day_button:
    'h-20 w-full flex-col items-start justify-start gap-0.5 rounded-none p-1.5 text-sm in-data-selected:bg-primary/4 in-data-selected:text-foreground in-data-selected:in-data-outside:text-muted-foreground focus-visible:ring-inset focus-visible:ring-offset-0 @max-xl:items-center @max-xl:px-0',
  month_caption: 'hidden',
  month_grid: 'w-full table-fixed',
  today: '*:after:start-4.5 *:after:top-6.5 *:after:bottom-auto @max-xl:*:after:start-1/2',
  weekday: 'h-9.5 w-auto px-3 text-start @max-xl:px-0 @max-xl:text-center',
};

export function Calendar16() {
  const [month, setMonth] = useState(today);
  const [day, setDay] = useState(new Date(2026, 11, 17));

  return (
    <Frame className="@container w-full max-w-2xl">
      <MonthBar month={month} onMonthChange={setMonth} />
      <FramePanel className="overflow-hidden p-0">
        <Calendar
          className="w-full"
          classNames={roomy}
          components={{ DayButton: VisitDay }}
          formatters={{ formatWeekdayName: (date) => shortWeekdayFormat.format(date) }}
          hideNavigation
          labels={{
            labelDayButton: (date, ...rest) =>
              `${labelDayButton(date, ...rest)}, ${countText(visitsOn(date).length)}`,
          }}
          mode="single"
          modifiers={{ past: { before: today }, weekend: { dayOfWeek: [0, 6] } }}
          modifiersClassNames={{ past: '*:text-muted-foreground', weekend: 'bg-muted/48' }}
          month={month}
          onMonthChange={setMonth}
          onSelect={setDay}
          required
          selected={day}
          today={today}
          weekStartsOn={1}
        />
      </FramePanel>
      <Popover handle={visitDays}>
        {({ payload }) => (
          <PopoverPopup className="w-68">{payload && <DayVisits date={payload} />}</PopoverPopup>
        )}
      </Popover>
    </Frame>
  );
}
