'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);

const shortcuts = [
  { name: 'Tomorrow', note: 'Wed 16', day: new Date(2026, 11, 16) },
  { name: 'This Friday', note: 'Fri 18', day: new Date(2026, 11, 18) },
  { name: 'Next Monday', note: 'Mon 21', day: new Date(2026, 11, 21) },
];

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

type DayProps = { day: Date; onPick: (day: Date) => void };

const Shortcuts = ({ day, onPick }: DayProps) => (
  <ul aria-label="Shortcuts" className="mb-2 grid grid-cols-3 gap-1.5">
    {shortcuts.map(({ name, note, day: target }) => (
      <li key={name}>
        <Button
          aria-pressed={target.getTime() === day.getTime()}
          className="h-12 w-full px-1 text-xs aria-pressed:border-primary aria-pressed:bg-primary/8 aria-pressed:text-primary sm:h-12 sm:text-sm"
          onClick={() => onPick(target)}
          variant="outline"
        >
          <span className="flex flex-col">
            <span className="leading-5">{name}</span>
            <span className="font-normal text-muted-foreground text-xs leading-4">{note}</span>
          </span>
        </Button>
      </li>
    ))}
  </ul>
);

export function DatePicker2() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(new Date(2026, 11, 21));
  const pick = (next: Date) => {
    setDay(next);
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-82 flex-col items-start gap-2">
      <Label htmlFor="due-date" id="due-date-label">
        Due date
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="due-date-label due-date"
          id="due-date"
          render={<Button className="w-full justify-start font-normal" variant="outline" />}
        >
          <CalendarIcon aria-hidden="true" />
          {dayFormat.format(day)}
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
          <Shortcuts day={day} onPick={pick} />
          <Calendar
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
            defaultMonth={day}
            disabled={{ before: today }}
            mode="single"
            onSelect={pick}
            required
            selected={day}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
}
