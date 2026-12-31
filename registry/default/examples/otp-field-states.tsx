import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const code = '482130';
const places = Array.from(code, (_, index) => index + 1);
const nameOf = (place: number) => (place === 1 ? undefined : `Digit ${place} of ${places.length}`);

export function OtpFieldStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <OTPField defaultValue={code} disabled length={places.length}>
          {places.map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
        </OTPField>
        <FieldDescription>You can try again in 5 minutes.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Read only</FieldLabel>
        <OTPField defaultValue={code} length={places.length} readOnly>
          {places.map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
        </OTPField>
        <FieldDescription>The code for your visit.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Wrong</FieldLabel>
        <OTPField defaultValue={code} length={places.length}>
          {places.map((place) => (
            <OTPFieldInput aria-label={nameOf(place)} key={place} />
          ))}
        </OTPField>
        <FieldError match>That code didn’t work. Ask for a new one.</FieldError>
      </Field>
    </div>
  );
}
