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
    <Field className="w-full max-w-64 sm:max-w-58" invalid={wrong}>
      <FieldLabel>Code from the email</FieldLabel>
      <OTPField length={places.length} onValueChange={setCode} value={code}>
        {places.map((place) => (
          <OTPFieldInput
            aria-invalid={wrong || undefined}
            aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
            key={place}
          />
        ))}
      </OTPField>
      {wrong ? (
        <FieldError className="min-h-8" match>
          That code didn’t work. Check the email or ask for a new one
        </FieldError>
      ) : (
        <FieldDescription className="min-h-8">You can try two more times</FieldDescription>
      )}
    </Field>
  );
}
