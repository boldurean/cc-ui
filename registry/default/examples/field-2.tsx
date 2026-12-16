import { Field, FieldError, FieldLabel, FieldRequired } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Field2() {
  return (
    <Field>
      <FieldLabel>
        Password <FieldRequired />
      </FieldLabel>
      <Input autoComplete="current-password" required type="password" />
      <FieldError>Enter your password.</FieldError>
    </Field>
  );
}
