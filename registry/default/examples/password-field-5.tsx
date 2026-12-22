import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { PasswordField } from '@/registry/default/ui/password-field';

export function PasswordField5() {
  return (
    <Field className="w-full" disabled>
      <FieldLabel>Password</FieldLabel>
      <PasswordField autoComplete="off" defaultValue="copper window seven" />
      <FieldDescription>Your company looks after this password.</FieldDescription>
    </Field>
  );
}
