'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { TimeField } from '@/registry/default/ui/time-field';

const days = [
  { value: 'thu', label: 'Thu, 17 December' },
  { value: 'fri', label: 'Fri, 18 December' },
  { value: 'mon', label: 'Mon, 21 December' },
];

export function TimeField20() {
  const [time, setTime] = useState<string | null>('14:30');
  const [told, setTold] = useState<string | null>(null);
  const isTold = time !== null && told === time;

  return (
    <div className="flex w-full max-w-80 flex-col gap-5 rounded-3xl border bg-background p-5">
      <div className="flex flex-col gap-0.5">
        <h3 className="font-bold text-xl">Visit in Bristol</h3>
        <p className="text-muted-foreground">New firewall, room 2</p>
      </div>
      <Field>
        <FieldLabel>Day</FieldLabel>
        <Select defaultValue="fri" items={days}>
          <SelectTrigger size="lg">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {days.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
      <Field>
        <FieldLabel>I arrive at</FieldLabel>
        <TimeField locale="en-GB" onValueChange={setTime} size="lg" value={time} />
        <FieldDescription>The front desk gets a message</FieldDescription>
      </Field>
      <Button
        disabled={time === null || isTold}
        focusableWhenDisabled
        onClick={() => setTold(time)}
        size="xl"
      >
        {isTold ? `They expect you at ${time}` : 'Tell the front desk'}
      </Button>
    </div>
  );
}
