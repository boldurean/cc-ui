'use client';

import { cn } from 'cn';
import { useState } from 'react';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';

const today = new Date(2026, 11, 15);
const holidays = [new Date(2026, 11, 25), new Date(2027, 0, 1)];

const halves = [
  { name: 'Morning', times: ['7:00', '8:00', '9:00', '10:00', '11:00'] },
  { name: 'Afternoon', times: ['12:00', '13:00', '14:00', '15:00', '16:00'] },
];

// Times that are gone, by day of the week. Monday is 1.
const takenOn: Record<number, string[]> = {
  1: ['7:00', '10:00', '11:00'],
  2: ['8:00', '12:00', '13:00', '14:00', '15:00'],
  3: ['9:00', '16:00'],
  4: ['7:00', '8:00', '10:00', '12:00', '13:00', '15:00'],
  5: ['8:00', '9:00', '13:00', '16:00'],
};

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const isWeekend = (date: Date) => date.getDay() % 6 === 0;

const freeOn = (day: Date) => {
  const taken = takenOn[day.getDay()] ?? [];
  return halves.flatMap(({ times }) => times).filter((time) => !taken.includes(time));
};

type TimesProps = { free: string[]; value?: string; onValueChange: (time: string) => void };

const Times = ({ free, value, onValueChange }: TimesProps) => (
  <RadioGroupPrimitive
    aria-label="Time"
    className="grid grid-cols-2 gap-x-2"
    onValueChange={(next) => onValueChange(String(next))}
    value={value}
  >
    {halves.map(({ name, times }) => (
      <div className="flex flex-col gap-1" key={name}>
        <p className="flex h-8 items-center justify-center font-medium text-muted-foreground/72 text-xs">
          {name}
        </p>
        {times.map((time) => (
          <RadioPrimitive.Root
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'w-full font-normal tabular-nums sm:h-9',
              'data-checked:border-primary data-checked:bg-primary/8 data-checked:font-medium data-checked:text-primary',
              'data-disabled:pointer-events-none data-disabled:border-transparent data-disabled:bg-transparent data-disabled:text-muted-foreground/72 data-disabled:line-through data-disabled:shadow-none data-disabled:before:hidden dark:data-disabled:bg-transparent'
            )}
            disabled={!free.includes(time)}
            key={time}
            value={time}
          >
            {time}
          </RadioPrimitive.Root>
        ))}
      </div>
    ))}
  </RadioGroupPrimitive>
);

export function Calendar8() {
  const [day, setDay] = useState(new Date(2026, 11, 18));
  const [wish, setWish] = useState('10:00');
  const free = freeOn(day);
  const time = free.includes(wish) ? wish : free.at(0);

  return (
    <Card className="@container w-full max-w-2xl">
      <CardPanel className="grid grid-cols-2 p-0 @max-xl:grid-cols-1">
        <Calendar
          className="w-full p-4 ps-5 [--cell-size:min(--spacing(8.5),calc((100cqw-2rem)/7))] @max-xl:p-3"
          classNames={{
            day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
            day_button: 'mx-auto',
            month_grid: 'w-full',
          }}
          defaultMonth={day}
          disabled={[{ before: today }, isWeekend, ...holidays]}
          endMonth={new Date(2027, 0)}
          mode="single"
          onSelect={setDay}
          required
          selected={day}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
        <div className="border-s p-4 pe-5 @max-xl:border-s-0 @max-xl:border-t @max-xl:p-3 @max-xl:pb-4">
          <p
            aria-live="polite"
            className="mb-1 flex h-9 items-center justify-between gap-4 text-sm @max-xl:px-1"
          >
            <span className="font-semibold">
              {weekdayFormat.format(day)} {dayFormat.format(day)}
            </span>
            <span className="text-muted-foreground">{free.length} free</span>
          </p>
          <Times free={free} onValueChange={setWish} value={time} />
        </div>
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription aria-live="polite" className="@max-sm:basis-full @max-sm:py-1">
          PO-48213, 2 rack servers to Dublin, {dayFormat.format(day)} at {time}
        </CardDescription>
        <Button className="@max-sm:flex-1">Book this time</Button>
      </CardFooter>
    </Card>
  );
}
