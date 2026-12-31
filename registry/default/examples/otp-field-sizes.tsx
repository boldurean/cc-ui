import { Field, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4];

const sizes = [
  { label: 'Default', size: 'default' },
  { label: 'Large', size: 'lg' },
] as const;

export function OtpFieldSizes() {
  return (
    <div className="flex flex-col gap-6">
      {sizes.map(({ label, size }) => (
        <Field key={size}>
          <FieldLabel>{label}</FieldLabel>
          <OTPField length={places.length} size={size}>
            {places.map((place) => (
              <OTPFieldInput
                aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
                key={place}
              />
            ))}
          </OTPField>
        </Field>
      ))}
    </div>
  );
}
