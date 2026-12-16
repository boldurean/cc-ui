'use client';

import { LockIcon, LockOpenIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4];

export function OtpField14() {
  const [pin, setPin] = useState('');
  const open = pin.length === places.length;

  return (
    <div className="flex w-full max-w-64 flex-col items-center gap-5 text-center">
      <span
        className={`grid size-12 place-items-center rounded-full transition-colors ${open ? 'bg-success/12 text-success-foreground' : 'bg-muted'}`}
      >
        {open ? (
          <LockOpenIcon aria-hidden="true" className="size-5" />
        ) : (
          <LockIcon aria-hidden="true" className="size-5" />
        )}
      </span>
      <div aria-live="polite">
        <p className="font-semibold">{open ? 'The door is open' : 'Server room, Dublin'}</p>
        <p className="text-muted-foreground text-sm">
          {open ? 'It locks again when you close it' : 'Type your four digits'}
        </p>
      </div>
      <Field className="items-center">
        <FieldLabel>Your door code</FieldLabel>
        <OTPField length={places.length} mask onValueChange={setPin} size="lg" value={pin}>
          {places.map((place) => (
            <OTPFieldInput
              aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
              key={place}
            />
          ))}
        </OTPField>
      </Field>
      <Button disabled={pin.length === 0} onClick={() => setPin('')} size="sm" variant="ghost">
        Clear
      </Button>
    </div>
  );
}
