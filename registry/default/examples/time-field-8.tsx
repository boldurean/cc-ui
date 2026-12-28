'use client';

import { useState } from 'react';
import { addMinutes, minutesOf } from '@/registry/default/lib/time';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';
const places = [
  { name: 'New York', hours: -5 },
  { name: 'Singapore', hours: 8 },
];

const partsOfDay = [
  { until: 6, name: 'In the night' },
  { until: 12, name: 'In the morning' },
  { until: 18, name: 'In the afternoon' },
  { until: 22, name: 'In the evening' },
];
const partOf = (time: string) =>
  partsOfDay.find(({ until }) => minutesOf(time) < until * 60)?.name ?? 'Late at night';

export function TimeField8() {
  const [time, setTime] = useState<string | null>('15:00');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Call with Northlink</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 pb-2">
        <Field>
          <FieldLabel>Starts, in Dublin</FieldLabel>
          <TimeField locale="en-GB" onValueChange={setTime} value={time} />
        </Field>
        <dl aria-live="polite" className="flex flex-col">
          {places.map(({ name, hours }) => {
            const there = time && addMinutes(time, hours * 60);
            return (
              <div className="flex min-h-13 items-center justify-between gap-3 border-t" key={name}>
                <dt className="flex min-w-0 flex-col">
                  <span className="font-medium text-sm">{name}</span>
                  <span className="text-muted-foreground text-xs">
                    {there ? partOf(there) : 'No time yet'}
                  </span>
                </dt>
                <dd className="text-sm tabular-nums">{there ?? '–'}</dd>
              </div>
            );
          })}
        </dl>
      </CardPanel>
    </Card>
  );
}
