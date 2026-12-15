'use client';

import { useId, useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

// In the order they come after today, Tuesday. Today's van has left, so Tuesday is last.
const comingDays = [
  { id: 'wed', when: 'tomorrow' },
  { id: 'thu', when: 'on Thursday' },
  { id: 'fri', when: 'on Friday' },
  { id: 'sat', when: 'on Saturday' },
  { id: 'sun', when: 'on Sunday' },
  { id: 'mon', when: 'on Monday' },
  { id: 'tue', when: 'next Tuesday' },
];

const week = [
  { id: 'mon', name: 'Monday' },
  { id: 'tue', name: 'Tuesday' },
  { id: 'wed', name: 'Wednesday' },
  { id: 'thu', name: 'Thursday' },
  { id: 'fri', name: 'Friday' },
  { id: 'sat', name: 'Saturday' },
  { id: 'sun', name: 'Sunday' },
];

const tripWords = [
  'No trips',
  'One trip',
  'Two trips',
  'Three trips',
  'Four trips',
  'Five trips',
  'Six trips',
  'Seven trips',
];

const planOf = (days: readonly string[]) => {
  const next = comingDays.find(({ id }) => days.includes(id));
  const trips = `${tripWords.at(days.length)} a week.`;
  return next ? `${trips} The next one is ${next.when} at 7:30.` : 'No trips. Pick a day.';
};

export function ToggleGroup10() {
  const id = useId();
  const [days, setDays] = useState(['mon', 'wed', 'fri']);

  return (
    <div className="grid w-full max-w-82 gap-3">
      <p className="font-medium text-sm" id={id}>
        Tim drives to Dublin on
      </p>
      <ToggleGroup
        aria-labelledby={id}
        className="grid w-full grid-cols-7 gap-1.5"
        multiple
        onValueChange={setDays}
        size="lg"
        value={days}
      >
        {week.map((day) => (
          <ToggleGroupItem
            aria-label={day.name}
            className="min-w-0 border-input text-muted-foreground sm:min-w-0"
            key={day.id}
            value={day.id}
          >
            {day.name.at(0)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p aria-live="polite" className="min-h-10 text-muted-foreground text-sm">
        {planOf(days)}
      </p>
    </div>
  );
}
