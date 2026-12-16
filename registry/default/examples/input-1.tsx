import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input1() {
  return (
    <Field>
      <FieldLabel>Device name</FieldLabel>
      <Input placeholder="e.g. Core switch 2" type="text" />
    </Field>
  );
}
