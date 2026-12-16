'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const firstHalf = [1, 2, 3];
const secondHalf = [4, 5, 6];
const codeLength = firstHalf.length + secondHalf.length;

const Digits = ({ places }: { places: readonly number[] }) =>
  places.map((place) => (
    <OTPFieldInput
      aria-label={place === 1 ? undefined : `Digit ${place} of ${codeLength}`}
      key={place}
    />
  ));

export function OtpField11() {
  const [code, setCode] = useState('');
  const [sentAgain, setSentAgain] = useState(false);
  const ready = code.length === codeLength;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Check your phone</CardTitle>
        <CardDescription>Six digits went to the number ending in 42</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Sign-in code</FieldLabel>
          <OTPField className="gap-1.5" length={codeLength} onValueChange={setCode} value={code}>
            <Digits places={firstHalf} />
            <OTPFieldSeparator />
            <Digits places={secondHalf} />
          </OTPField>
          <FieldDescription aria-live="polite">
            {sentAgain ? 'A new code is on its way' : 'It works for ten minutes'}
          </FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <Button disabled={sentAgain} onClick={() => setSentAgain(true)} variant="ghost">
          Send again
        </Button>
        <Button disabled={!ready}>Sign in</Button>
      </CardFooter>
    </Card>
  );
}
