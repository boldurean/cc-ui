'use client';

import { useId, useState } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Input } from '@/registry/default/ui/input';

export function Fieldset4() {
  const noteId = useId();
  const [other, setOther] = useState(false);

  return (
    <Fieldset
      aria-describedby={noteId}
      className="@container flex w-full min-w-0 max-w-md flex-col gap-5"
    >
      <div className="flex flex-col gap-0.5">
        <FieldsetLegend>Pickup on Thursday</FieldsetLegend>
        <p aria-live="polite" className="text-muted-foreground text-sm" id={noteId}>
          {other ? 'Someone else' : 'Tim Collins'} takes the old laptops back
        </p>
      </div>
      <Field className="flex-row gap-2">
        <Checkbox checked={other} onCheckedChange={setOther} />
        <div className="flex flex-col gap-1">
          <FieldLabel>Someone else comes</FieldLabel>
          <FieldDescription>Tick it to say who, the gate needs a name and a plate</FieldDescription>
        </div>
      </Field>
      <Fieldset
        aria-label="Who comes"
        className="grid min-w-0 grid-cols-[minmax(0,1fr)_9.5rem] gap-x-3 gap-y-5 ps-6 *:first:col-span-full @max-sm:grid-cols-1"
        disabled={!other}
      >
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input autoComplete="off" placeholder="e.g. Anton Klymko" />
        </Field>
        <Field>
          <FieldLabel>Phone</FieldLabel>
          <Input autoComplete="off" placeholder="e.g. +353 20 915 0163" type="tel" />
        </Field>
        <Field>
          <FieldLabel>Number plate</FieldLabel>
          <Input autoComplete="off" placeholder="e.g. 262-D-1234" />
        </Field>
      </Fieldset>
    </Fieldset>
  );
}
