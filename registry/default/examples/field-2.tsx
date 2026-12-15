import { Field, FieldError, FieldLabel, FieldRequired } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Field2() {
  return (
    <Field>
      <FieldLabel>
        Password <FieldRequired />
      </FieldLabel>
      <Input placeholder="Enter password" required type="password" />
      <FieldError>Please fill out this field.</FieldError>
    </Field>
  );
}
