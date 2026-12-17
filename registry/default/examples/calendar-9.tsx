'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';

const perYear = 25;
const january = new Date(2027, 0, 1);

const isWeekend = (date: Date) => date.getDay() % 6 === 0;
const outsideYear = [{ before: january }, { after: new Date(2027, 11, 31) }];

const countOf = (days: number) => `${days === 0 ? 'No' : days} ${days === 1 ? 'day' : 'days'}`;

export function Calendar9() {
  const [days, setDays] = useState<Date[]>(() =>
    [8, 18, 22, 27].map((day) => new Date(2027, 0, day))
  );

  return (
    <Card className="@container w-full max-w-82">
      <CardPanel className="p-4 @max-2xs:p-3">
        <Calendar
          className="w-full [--cell-size:min(--spacing(8.5),calc((100cqw-2rem)/7))]"
          classNames={{
            day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
            day_button: 'mx-auto',
            month_grid: 'w-full',
          }}
          defaultMonth={january}
          disabled={[...outsideYear, january, isWeekend]}
          endMonth={new Date(2027, 11)}
          max={perYear}
          mode="multiple"
          onSelect={(next) => setDays(next ?? [])}
          selected={days}
          startMonth={january}
          today={new Date(2026, 11, 15)}
          weekStartsOn={1}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {countOf(days.length)}, {perYear - days.length} left in 2027
        </CardDescription>
        <Button disabled={days.length === 0} variant="outline">
          Ask Vasilii
        </Button>
      </CardFooter>
    </Card>
  );
}
