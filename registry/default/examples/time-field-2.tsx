'use client';

import { useState } from 'react';
import { addMinutes, lengthText, minutesBetween } from '@/registry/default/lib/time';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

type Time = string | null;

export function TimeField2() {
  const [start, setStart] = useState<Time>('09:30');
  const [end, setEnd] = useState<Time>('12:00');
  const lengthTo = (time: string) => (start ? lengthText(minutesBetween(start, time)) : undefined);
  const moveStart = (next: Time) => {
    setStart(next);
    if (next && start && end) setEnd(addMinutes(next, minutesBetween(start, end)));
  };

  return (
    <div className="flex w-full max-w-80 gap-3">
      <Field className="min-w-0 flex-1">
        <FieldLabel>Start</FieldLabel>
        <TimeField locale="en-GB" onValueChange={moveStart} value={start} />
      </Field>
      <Field className="min-w-0 flex-1">
        <FieldLabel>End</FieldLabel>
        <TimeField
          locale="en-GB"
          min={start ? addMinutes(start, 15) : undefined}
          noteFor={lengthTo}
          onValueChange={setEnd}
          value={end}
        />
      </Field>
    </div>
  );
}
