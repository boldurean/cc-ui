import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Field3() {
  return (
    <Field disabled>
      <FieldLabel>Email</FieldLabel>
      <Input disabled defaultValue="tim@example.com" type="email" />
      <FieldDescription>Only an admin can change it</FieldDescription>
    </Field>
  );
}
