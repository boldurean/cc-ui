'use client';

import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Field10() {
  return (
    <Field>
      <FieldLabel>Bio</FieldLabel>
      <Textarea maxLength={500} placeholder="e.g. I look after the racks in Dublin" />
      <FieldDescription>Up to 500 characters</FieldDescription>
    </Field>
  );
}
