import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { PasswordField } from '@/registry/default/ui/password-field';

export const SignInPassword = () => (
  <Field name="password">
    <FieldLabel>Password</FieldLabel>
    <PasswordField required />
    <FieldError match="valueMissing">Enter your password.</FieldError>
  </Field>
);
