'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function DatePicker1() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(new Date(2026, 11, 22));
  const pick = (next: Date) => {
    setDay(next);
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-82 flex-col items-start gap-2">
      <Label htmlFor="delivery-day" id="delivery-day-label">
        Delivery day
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="delivery-day-label delivery-day"
          id="delivery-day"
          render={<Button className="w-full justify-start font-normal" variant="outline" />}
        >
          <CalendarIcon aria-hidden="true" />
          {dayFormat.format(day)}
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
          <Calendar
            autoFocus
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
