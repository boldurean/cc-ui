import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function FieldWithErrorDemo() {
  return (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input autoComplete="email" placeholder="e.g. tim@example.com" type="email" />
      <FieldError>Enter an email such as tim@example.com.</FieldError>
    </Field>
  );
}
