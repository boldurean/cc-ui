import { Field, FieldLabel } from '@/registry/default/ui/field';
import { PasswordField } from '@/registry/default/ui/password-field';

export function PasswordField1() {
  return (
    <Field className="w-full">
      <FieldLabel>Password</FieldLabel>
      <PasswordField defaultValue="copper window seven" />
    </Field>
  );
}
