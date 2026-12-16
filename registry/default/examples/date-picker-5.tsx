'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);
const firstDay = new Date(2026, 11, 17);
const siteClosed = { from: new Date(2026, 11, 24), to: new Date(2027, 0, 3) };
const weekend = { dayOfWeek: [0, 6] };

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const nameOf = (day: Date) => `${weekdayFormat.format(day)} ${dayFormat.format(day)}`;

const BlockedNote = () => (
  <p className="-mx-2 mt-2 border-t px-4 pt-3 pb-1.5 text-muted-foreground text-xs leading-4">
    Hartmann needs 2 days to ship.
    <br />
    Bristol is closed 24 December to 3 January.
  </p>
);

export function DatePicker5() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(new Date(2026, 11, 18));
  const pick = (next: Date) => {
    setDay(next);
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <div>
        <p className="font-medium text-sm leading-5">2 rack servers, 1U</p>
        <p className="text-muted-foreground text-xs leading-4">PO-48213, Hartmann to Bristol</p>
      </div>
      <div className="flex flex-col items-start gap-2">
        <Label htmlFor="deliver-on" id="deliver-on-label">
          Deliver on
        </Label>
        <Popover onOpenChange={setOpen} open={open}>
          <PopoverTrigger
            aria-labelledby="deliver-on-label deliver-on"
            id="deliver-on"
            render={
              <Button
                className="w-full justify-start font-normal *:data-[slot=button-label]:min-w-0"
                variant="outline"
              />
            }
          >
            <CalendarIcon aria-hidden="true" />
            <span className="truncate">{nameOf(day)}</span>
          </PopoverTrigger>
          <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
            <Calendar
              className="w-full [--cell-size:--spacing(8.5)]"
              classNames={{
                day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
                day_button: 'mx-auto',
                month_grid: 'w-full',
              }}
              defaultMonth={day}
              disabled={[{ before: firstDay }, weekend, siteClosed]}
              mode="single"
              onSelect={pick}
              required
              selected={day}
              startMonth={today}
              today={today}
              weekStartsOn={1}
            />
            <BlockedNote />
          </PopoverPopup>
        </Popover>
      </div>
    </div>
  );
}
