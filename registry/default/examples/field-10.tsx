'use client';

import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Field10() {
  return (
    <Field>
      <FieldLabel>Bio</FieldLabel>
      <Textarea maxLength={500} placeholder="Tell us about yourself…" />
      <FieldDescription>Write a short bio. Maximum 500 characters.</FieldDescription>
    </Field>
  );
}
