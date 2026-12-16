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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4];
const lastDigits = '4418';

export function OtpField15() {
  const [typed, setTyped] = useState('');
  const right = typed === lastDigits;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Wipe this laptop</CardTitle>
        <CardDescription>All data goes away for good</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <p className="flex justify-between rounded-lg bg-muted px-3 py-2.5 text-sm">
          <span className="text-muted-foreground">Serial number</span>
          <span className="font-medium tabular-nums">SN-7204-{lastDigits}</span>
        </p>
        <Field>
          <FieldLabel>Its last four digits</FieldLabel>
          <OTPField
            autoComplete="off"
            length={places.length}
            onValueChange={setTyped}
            value={typed}
          >
            {places.map((place) => (
              <OTPFieldInput
                aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
                key={place}
              />
            ))}
          </OTPField>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button variant="outline">Keep it</Button>
        <Button disabled={!right} variant="destructive">
          Wipe laptop
        </Button>
      </CardFooter>
    </Card>
  );
}
