import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input3() {
  return (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input autoComplete="email" placeholder="e.g. tim@example.com" size="lg" type="email" />
    </Field>
  );
}
