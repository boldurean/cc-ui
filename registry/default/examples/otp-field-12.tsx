'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];
const wrongCode = '482103';

export function OtpField12() {
  const [code, setCode] = useState(wrongCode);
  const wrong = code === wrongCode;

  return (
    <Field className="w-fit" invalid={wrong}>
      <FieldLabel>Code from the email</FieldLabel>
      <OTPField length={places.length} onValueChange={setCode} value={code}>
        {places.map((place) => (
          <OTPFieldInput
            aria-invalid={wrong || undefined}
            aria-label={`Digit ${place} of ${places.length}`}
            key={place}
          />
        ))}
      </OTPField>
      {wrong ? (
        <FieldError match>This code is not right. You can try two more times</FieldError>
      ) : (
        <FieldDescription>Two more tries</FieldDescription>
      )}
    </Field>
  );
}
