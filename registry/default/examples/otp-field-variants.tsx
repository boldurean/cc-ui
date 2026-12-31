import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];
const nameOf = (place: number) =>
  place === 1 ? undefined : `Character ${place} of ${places.length}`;

export function OtpFieldVariants() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>Verification code</FieldLabel>
        <OTPField length={places.length}>
          {places.slice(0, 3).map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
          <OTPFieldSeparator />
          {places.slice(3).map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
        </OTPField>
        <FieldDescription>Two groups, as in 123 456.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Door PIN</FieldLabel>
        <OTPField defaultValue="4815" length={places.length} mask>
          {places.map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
        </OTPField>
        <FieldDescription>Nobody nearby can read it.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Recovery code</FieldLabel>
        <OTPField length={places.length} validationType="alphanumeric">
          {places.map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
        </OTPField>
        <FieldDescription>Letters and digits, such as A7C9XZ.</FieldDescription>
      </Field>
    </div>
  );
}
