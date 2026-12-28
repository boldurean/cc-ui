'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

export function TimeField1() {
  const [time, setTime] = useState<string | null>('09:30');

  return (
    <Field className="w-full max-w-64">
      <FieldLabel>Start</FieldLabel>
      <TimeField locale="en-GB" onValueChange={setTime} value={time} />
      <FieldDescription>Type 930, 9.30 or 2 pm, or pick one from the list</FieldDescription>
    </Field>
  );
}
