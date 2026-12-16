'use client';

import { useEffect, useState } from 'react';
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
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];
const pauseSeconds = 60;

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

const useCountdown = (start: number) => {
  const [left, setLeft] = useState(start);

  useEffect(() => {
    if (left === 0) return undefined;
    const timer = window.setTimeout(() => setLeft(left - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left]);

  return [left, setLeft] as const;
};

export function OtpField16() {
  const [code, setCode] = useState('');
  const [sentAgain, setSentAgain] = useState(false);
  const [left, setLeft] = useCountdown(42);
  const confirmed = code.length === places.length;
  const hint = sentAgain ? 'A new code is on its way' : 'The code works for 10 minutes';

  const sendAgain = () => {
    setCode('');
    setSentAgain(true);
    setLeft(pauseSeconds);
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Confirm your email</CardTitle>
        <CardDescription>We sent a code to vasilii@example.com</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Code from the email</FieldLabel>
          <OTPField
            className="max-[22.5rem]:gap-1.5"
            length={places.length}
            onValueChange={setCode}
            value={code}
          >
            {places.map((place) => (
              <OTPFieldInput
                aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
                className="max-[22.5rem]:size-7"
                key={place}
              />
            ))}
          </OTPField>
          <FieldDescription aria-live="polite">
            {confirmed ? 'Your email is confirmed' : hint}
          </FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription className="@max-2xs:hidden">
          {confirmed ? 'All set' : 'No email yet?'}
        </CardDescription>
        {confirmed ? (
          <Button className="@max-2xs:flex-1">Continue</Button>
        ) : (
          <Button
            className="min-w-40 tabular-nums @max-2xs:flex-1"
            disabled={left > 0}
            focusableWhenDisabled
            onClick={sendAgain}
            variant="outline"
          >
            {left > 0 ? `Send again in ${clock(left)}` : 'Send again'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
