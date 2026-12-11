import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const codeLength = 6;

const slots = Array.from({ length: codeLength }, (_, index) => ({
  key: `slot-${index}`,
  position: index + 1,
}));

export const SignInCode = () => (
  <Field>
    <FieldLabel>Sign-in code</FieldLabel>
    <OTPField length={codeLength} name="code">
      {slots.map(({ key, position }) => (
        <OTPFieldInput
          key={key}
          aria-label={position === 1 ? undefined : `Character ${position} of ${codeLength}`}
        />
      ))}
    </OTPField>
    <FieldDescription>We sent a 6-digit code to your email.</FieldDescription>
  </Field>
);
