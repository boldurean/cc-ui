import { Field, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const code = '482130';
const places = Array.from(code, (_, place) => place + 1);

export function OtpField25() {
  return (
    <Field>
      <FieldLabel>Code for the visit</FieldLabel>
      <OTPField length={code.length} readOnly value={code}>
        {places.map((place) => (
          <OTPFieldInput
            aria-label={place === 1 ? undefined : `Digit ${place} of ${code.length}`}
            key={place}
          />
        ))}
      </OTPField>
    </Field>
  );
}
