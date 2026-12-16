'use client';

import { defaultDateLib } from '@daypicker/react';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const today = new Date(2026, 11, 15);
const firstYear = 2019;
const years = Array.from({ length: today.getFullYear() - firstYear + 1 }, (_, i) => firstYear + i);
const warrantyYears = 3;

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const countOf = (count: number, noun: string) => `${count} ${noun}${count === 1 ? '' : 's'}`;

const timeSince = (day: Date) => {
  // The running month counts only when it is full.
  const running = day.getDate() > today.getDate() ? 1 : 0;
  const months = defaultDateLib.differenceInCalendarMonths(today, day) - running;
  const parts = [
    { count: Math.floor(months / 12), noun: 'year' },
    { count: months % 12, noun: 'month' },
  ].filter(({ count }) => count > 0);

  return parts.length === 0
    ? 'Less than a month'
    : parts.map(({ count, noun }) => countOf(count, noun)).join(', ');
};

const YearList = ({ year, onPick }: { year: number; onPick: (year: number) => void }) => {
  const list = useRef<HTMLUListElement>(null);

  // On a phone the years stand in a row. The one on show stays in view there.
  useEffect(() => {
    const shown = list.current?.querySelectorAll('li').item(year - firstYear);
    const viewport = list.current?.closest('[data-slot=scroll-area-viewport]');
    viewport?.scrollTo({ left: (shown?.offsetLeft ?? 0) - 64 });
  }, [year]);

  return (
    <ScrollArea className="h-76 w-18 @max-sm:h-auto @max-sm:w-full" overscrollContain scrollFade>
      <ul
        aria-label="Year"
        className="relative flex flex-col gap-1.5 @max-sm:w-max @max-sm:flex-row @max-sm:gap-1"
        ref={list}
      >
        {years.map((one) => (
          <li key={one}>
            <Button
              aria-pressed={one === year}
              className="w-full tabular-nums focus-visible:ring-inset focus-visible:ring-offset-0 aria-pressed:bg-muted"
              onClick={() => onPick(one)}
              variant="ghost"
            >
              {one}
            </Button>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
};

const Facts = ({ bought }: { bought: Date }) => {
  const coveredUntil = defaultDateLib.addYears(bought, warrantyYears);
  const isOver = coveredUntil < today;

  return (
    <dl aria-live="polite" className="divide-y border-t text-sm">
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3">
        <dt className="text-muted-foreground">In use for</dt>
        <dd className="font-medium">{timeSince(bought)}</dd>
      </div>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3">
        <dt className="text-muted-foreground">Warranty, {warrantyYears} years</dt>
        <dd className="flex items-center gap-2 font-medium">
          <Badge variant={isOver ? 'warning' : 'success'}>{isOver ? 'Over' : 'Covered'}</Badge>
          {dayFormat.format(coveredUntil)}
        </dd>
      </div>
    </dl>
  );
};

export function Calendar18() {
  const [bought, setBought] = useState(new Date(2021, 5, 10));
  const [month, setMonth] = useState(bought);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="@max-2xs:px-4">
        <CardTitle>Rack, 42U</CardTitle>
        <CardDescription>RA-420, rack A4 in Hall 1</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 pb-3 @max-2xs:px-4">
        <div className="flex gap-4 @max-sm:flex-col @max-sm:gap-3">
          <div className="shrink-0 border-e pe-4 @max-sm:border-e-0 @max-sm:pe-0">
            <YearList
              onPick={(year) => setMonth(new Date(year, month.getMonth()))}
              year={month.getFullYear()}
            />
          </div>
          <Calendar
            className="w-full min-w-0 flex-1 [--cell-size:--spacing(8.5)]"
            classNames={{
              day_button: 'mx-auto w-full max-w-(--cell-size)',
              month_grid: 'w-full',
            }}
            disabled={{ after: today }}
            endMonth={today}
            mode="single"
            month={month}
            onMonthChange={setMonth}
            onSelect={setBought}
            required
            selected={bought}
            startMonth={new Date(firstYear, 0)}
            today={today}
            weekStartsOn={1}
          />
        </div>
        <Facts bought={bought} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">Bought on {dayFormat.format(bought)}</CardDescription>
        <Button>Save the day</Button>
      </CardFooter>
    </Card>
  );
}
