import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input5() {
  return (
    <Field>
      <FieldLabel>Delivery note</FieldLabel>
      <Input type="file" />
    </Field>
  );
}
