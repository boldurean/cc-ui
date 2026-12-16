import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input2() {
  return (
    <Field>
      <FieldLabel>Room</FieldLabel>
      <Input placeholder="e.g. Server room 2" size="sm" type="text" />
    </Field>
  );
}
