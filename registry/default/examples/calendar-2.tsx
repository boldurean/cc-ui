'use client';
import * as React from 'react';
import { Calendar } from '@/registry/default/ui/calendar';

export function Calendar2() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());
  return (
    <Calendar
      className="[--cell-size:min(--spacing(11),calc((100vw-4.5rem)/7))] sm:[--cell-size:--spacing(10)]"
      mode="single"
      onSelect={setDate}
      selected={date}
      weekStartsOn={1}
    />
  );
}
