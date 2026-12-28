'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

const isClosed = (time: string) => time > '18:00';

export function TimeField3() {
  const [time, setTime] = useState<string | null>('17:45');

  return (
    <Field className="w-full max-w-64">
      <FieldLabel>Collect at</FieldLabel>
      <TimeField
        locale="en-GB"
        max="19:00"
        min="08:00"
        noteFor={(one) => (isClosed(one) ? 'Closed' : undefined)}
        onValueChange={setTime}
        problemWith={(one) => (isClosed(one) ? 'The warehouse closes at 18:00' : undefined)}
        value={time}
      />
    </Field>
  );
}
