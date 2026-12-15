'use client';

import { LockIcon } from 'lucide-react';
import { useId } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const relations = ['Friend', 'Partner', 'Parent', 'Sibling', 'Neighbor'];

const RelationField = () => (
  <Field>
    <FieldLabel>Relation</FieldLabel>
    <Select defaultValue="Friend">
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {relations.map((relation) => (
          <SelectItem key={relation} value={relation}>
            {relation}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

export function Fieldset6() {
  const noteId = useId();

  return (
    <Fieldset
      aria-describedby={noteId}
      className="@container flex w-full min-w-0 max-w-md flex-col gap-5"
    >
      <FieldsetLegend>Who to call if you get hurt</FieldsetLegend>
      <p
        className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2.5 text-muted-foreground text-sm"
        id={noteId}
      >
        <LockIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Only Vasilii Boldurean, your site lead, can see this
      </p>
      <div className="grid grid-cols-[minmax(0,1fr)_8.75rem] gap-x-3 gap-y-5 @max-sm:grid-cols-1">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input autoComplete="off" defaultValue="Fergal Coffey" />
        </Field>
        <RelationField />
      </div>
      <Field>
        <FieldLabel>Phone</FieldLabel>
        <Input autoComplete="off" defaultValue="+353 20 915 0163" type="tel" />
        <FieldDescription>A number that also works at night</FieldDescription>
      </Field>
    </Fieldset>
  );
}
