'use client';

import { useState } from 'react';
import { Calendar } from '@/registry/default/ui/calendar';

const today = new Date(2026, 11, 15);

export function Calendar7() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 17));

  return (
    <Calendar
      className="w-full max-w-82 rounded-2xl border bg-background p-2.5 [--cell-size:--spacing(8.5)]"
      classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
      defaultMonth={today}
      mode="single"
      onSelect={setDay}
      selected={day}
      today={today}
      weekStartsOn={1}
    />
  );
}
