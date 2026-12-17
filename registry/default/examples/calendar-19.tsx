'use client';

import { type DateRange, defaultDateLib } from '@daypicker/react';
import { TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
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

const today = new Date(2026, 11, 15);
// A ticket keeps the hall open on these days.
const ticket = { from: new Date(2026, 11, 16), to: new Date(2026, 11, 18) };

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

// One press is a day already. The second press makes it longer.
const lastOf = ({ from, to }: DateRange) => to ?? from ?? today;

const daysIn = (closed: DateRange) =>
  defaultDateLib.differenceInCalendarDays(lastOf(closed), closed.from ?? today) + 1;

const daysText = (closed: DateRange) =>
  `${daysIn(closed)} ${daysIn(closed) === 1 ? 'day' : 'days'}`;

const rangeText = (closed: DateRange) => {
  const from = closed.from ?? today;
  const to = lastOf(closed);
  if (defaultDateLib.isSameDay(from, to)) return dayFormat.format(from);
  const start = defaultDateLib.isSameMonth(from, to) ? from.getDate() : dayFormat.format(from);
  return `${start} – ${dayFormat.format(to)}`;
};

export function Calendar19() {
  const [closed, setClosed] = useState<DateRange>({
    from: new Date(2026, 11, 19),
    to: new Date(2026, 11, 21),
  });

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="flex flex-wrap items-baseline justify-between @max-2xs:px-4">
        <CardTitle>Close Hall 1</CardTitle>
        <CardDescription>To add more cooling</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 @max-2xs:px-4">
        <div>
          <Calendar
            className="mx-auto w-full max-w-84 [--cell-size:min(--spacing(8.5),calc((100cqw-2rem)/7))]"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] w-auto py-0.5',
              day_button: 'w-full',
              month_grid: 'w-full table-fixed',
            }}
            defaultMonth={today}
            disabled={[{ before: today }, ticket]}
            endMonth={new Date(2027, 2)}
            excludeDisabled
            mode="range"
            onSelect={setClosed}
            required
            resetOnSelect
            selected={closed}
            startMonth={today}
            today={today}
            weekStartsOn={1}
          />
          <p className="pt-3 text-center text-muted-foreground text-sm">
            A ticket is open until {dayFormat.format(ticket.to)}
          </p>
        </div>
        <Alert role="note" variant="warning">
          <TriangleAlertIcon aria-hidden="true" />
          <AlertTitle>14 racks go off</AlertTitle>
          <AlertDescription>Dublin works from Hall 2 for {daysText(closed)}.</AlertDescription>
        </Alert>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {rangeText(closed)}, {daysText(closed)}
        </CardDescription>
        <Button>Close the hall</Button>
      </CardFooter>
    </Card>
  );
}
