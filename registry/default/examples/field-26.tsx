'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
} from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';

const people = [
  { id: 'vasilii', name: 'Vasilii Boldurean', role: 'Site lead, Dublin' },
  { id: 'fergal', name: 'Fergal Coffey', role: 'Purchasing' },
  { id: 'michael', name: 'Michael Lever', role: 'Service desk' },
];

type Person = (typeof people)[number];

const rule = 'Pick at least one person.';
const problemOf = (value: unknown) => (Array.isArray(value) && value.length > 0 ? null : rule);

const hintFor = (count: number, saved: boolean) =>
  count === 0 ? rule : `${saved ? 'Saved, ' : ''}${count} of ${people.length} people can approve`;

// The whole row is the label. Only the edge of the group turns red, not every box in it.
const PersonRow = ({ id, name, role }: Person) => (
  <FieldItem className="w-full border-t first:border-t-0">
    <FieldLabel className="w-full cursor-pointer gap-3 px-4 py-2.5">
      <Checkbox className="aria-invalid:border-input" value={id} />
      <span className="min-w-0">
        <span className="block text-sm leading-5">{name}</span>
        <span className="block font-normal text-muted-foreground text-xs leading-4">{role}</span>
      </span>
    </FieldLabel>
  </FieldItem>
);

export function Field26() {
  const [picked, setPicked] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const pick = (next: string[]) => {
    setPicked(next);
    setSaved(false);
  };

  return (
    <Form className="w-full max-w-82" onFormSubmit={() => setSaved(true)}>
      <Field name="approvers" render={(props) => <Fieldset {...props} />} validate={problemOf}>
        <div className="flex w-full items-center justify-between gap-3">
          <FieldsetLegend className="font-medium text-sm leading-4">Who can approve</FieldsetLegend>
          <span className="text-muted-foreground text-xs">Orders over €5,000</span>
        </div>
        <CheckboxGroup
          className="w-full gap-0 rounded-xl border bg-background data-invalid:border-destructive/36"
          onValueChange={pick}
          value={picked}
        >
          {people.map((person) => (
            <PersonRow key={person.id} {...person} />
          ))}
        </CheckboxGroup>
        {/* The hint and the error share one line, so the button keeps its place. */}
        <div className="flex w-full items-center justify-between gap-3">
          <div aria-live="polite">
            <FieldDescription className="data-invalid:hidden">
              {hintFor(picked.length, saved)}
            </FieldDescription>
            <FieldError />
          </div>
          <Button size="sm" type="submit">
            Save approvers
          </Button>
        </div>
      </Field>
    </Form>
  );
}
