import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Field1() {
  return (
    <Field>
      <FieldLabel>Name</FieldLabel>
      <Input autoComplete="name" placeholder="e.g. Tim Collins" type="text" />
      <FieldDescription>Visible on your profile</FieldDescription>
    </Field>
  );
}
