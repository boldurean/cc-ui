'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Drawer,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { Label } from '@/registry/default/ui/label';

const today = new Date(2026, 11, 15);
const closed = [{ dayOfWeek: [0, 6] }, new Date(2026, 11, 25), new Date(2027, 0, 1)];

const shortcuts = [
  { name: 'Tomorrow', day: new Date(2026, 11, 16) },
  { name: 'Friday', day: new Date(2026, 11, 18) },
  { name: 'Monday', day: new Date(2026, 11, 21) },
];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const shortFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

type DayProps = { day: Date; onPick: (day: Date) => void };

const Shortcuts = ({ day, onPick }: DayProps) => (
  <ul aria-label="Shortcuts" className="grid grid-cols-3 gap-2">
    {shortcuts.map(({ name, day: target }) => (
      <li key={name}>
        <Button
          aria-pressed={target.getTime() === day.getTime()}
          className="w-full px-1 text-sm aria-pressed:border-primary aria-pressed:bg-primary/8 aria-pressed:text-primary"
          onClick={() => onPick(target)}
          variant="outline"
        >
          {name}
        </Button>
      </li>
    ))}
  </ul>
);

// It starts from the day of the visit each time the drawer opens.
const DayPanel = ({ day, onPick }: DayProps) => {
  const [next, setNext] = useState(day);
  const [month, setMonth] = useState(day);
  const pick = (picked: Date) => {
    setNext(picked);
    setMonth(picked);
  };

  return (
    <>
      <DrawerPanel className="flex flex-col gap-4">
        <Calendar
          className="w-full sm:[--cell-size:--spacing(10)]"
          classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
          disabled={[{ before: today }, ...closed]}
          mode="single"
          month={month}
          onMonthChange={setMonth}
          onSelect={pick}
          required
          selected={next}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
        <Shortcuts day={next} onPick={pick} />
      </DrawerPanel>
      <DrawerFooter variant="bare">
        <DrawerClose className="w-full" onClick={() => onPick(next)} render={<Button size="lg" />}>
          Go on {weekdayFormat.format(next)} {shortFormat.format(next)}
        </DrawerClose>
      </DrawerFooter>
    </>
  );
};

export function DatePicker15() {
  const [day, setDay] = useState(new Date(2026, 11, 16));

  return (
    <div className="flex w-full max-w-82 flex-col items-start gap-2">
      <Label htmlFor="swap-day" id="swap-day-label">
        Day of the disk swap
      </Label>
      <Drawer>
        <DrawerTrigger
          aria-labelledby="swap-day-label swap-day"
          id="swap-day"
          render={<Button className="w-full justify-start font-normal" variant="outline" />}
        >
          <CalendarIcon aria-hidden="true" />
          {dayFormat.format(day)}
        </DrawerTrigger>
        <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar showCloseButton variant="inset">
          <DrawerHeader>
            <DrawerTitle>Disk swap in Leeds</DrawerTitle>
          </DrawerHeader>
          <DayPanel day={day} onPick={setDay} />
        </DrawerPopup>
      </Drawer>
    </div>
  );
}
