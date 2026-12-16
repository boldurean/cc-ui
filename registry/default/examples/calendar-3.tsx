'use client';

import type { DateRange } from '@daypicker/react';
import * as React from 'react';
import { Calendar } from '@/registry/default/ui/calendar';

const nextWeek = (from: Date): DateRange => ({
  from,
  to: new Date(from.getFullYear(), from.getMonth(), from.getDate() + 7),
});

export function Calendar3() {
  const [range, setRange] = React.useState<DateRange | undefined>(() => nextWeek(new Date()));

  return <Calendar mode="range" onSelect={setRange} selected={range} weekStartsOn={1} />;
}
