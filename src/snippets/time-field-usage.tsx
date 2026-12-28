import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

export const StartField = () => {
  const [start, setStart] = useState<string | null>('09:30');

  return (
    <Field>
      <FieldLabel>Start</FieldLabel>
      <TimeField onValueChange={setStart} value={start} />
    </Field>
  );
};
