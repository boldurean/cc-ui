'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);
const bought = new Date(2023, 2, 3);
const lastMonth = new Date(2028, 11);

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

const monthsBetween = (from: Date, to: Date) =>
  (to.getFullYear() - from.getFullYear()) * 12 +
  (to.getMonth() - from.getMonth()) -
  (to.getDate() < from.getDate() ? 1 : 0);

// 36 months read “3 years”, 40 read “3 years 4 months”.
const spanOf = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [years > 0 && plural(years, 'year'), rest > 0 && plural(rest, 'month')];
  return parts.filter(Boolean).join(' ') || 'under a month';
};

const WarrantyBadge = ({ end }: { end: Date }) =>
  end < today ? <Badge variant="warning">Over</Badge> : <Badge variant="success">Covered</Badge>;

export function DatePicker7() {
  const [open, setOpen] = useState(false);
  const [end, setEnd] = useState(new Date(2026, 2, 3));
  const pick = (next: Date) => {
    setEnd(next);
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <div>
        <p className="font-medium text-sm leading-5">Laptop, 14 inch</p>
        <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
          LT-140, {spanOf(monthsBetween(bought, end))} from {dayFormat.format(bought)}
        </p>
      </div>
      <div className="flex flex-col items-start gap-2">
        <Label htmlFor="warranty-end" id="warranty-end-label">
          Warranty ends
        </Label>
        <Popover onOpenChange={setOpen} open={open}>
          <PopoverTrigger
            aria-labelledby="warranty-end-label warranty-end"
            id="warranty-end"
            render={
              <Button
                className="w-full font-normal *:data-[slot=button-label]:w-full"
                variant="outline"
              />
            }
          >
            <CalendarIcon aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-start">{dayFormat.format(end)}</span>
            <WarrantyBadge end={end} />
          </PopoverTrigger>
          <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
            <Calendar
              captionLayout="dropdown"
              className="w-full [--cell-size:--spacing(8.5)]"
              classNames={{
                day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
                day_button: 'mx-auto',
                month_grid: 'w-full',
              }}
              defaultMonth={end}
              disabled={{ before: bought }}
              endMonth={lastMonth}
              mode="single"
              onSelect={pick}
              required
              selected={end}
              startMonth={bought}
              today={today}
              weekStartsOn={1}
            />
          </PopoverPopup>
        </Popover>
      </div>
    </div>
  );
}
