'use client';

import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];

const Locked = () => (
  <FramePanel className="flex flex-col items-center gap-5 py-7 text-center">
    <div className="flex flex-col items-center">
      <span className="mb-3 grid size-11 place-items-center rounded-full bg-muted">
        <LockIcon aria-hidden="true" className="size-5" />
      </span>
      <p className="font-semibold">Locked for 10 minutes</p>
      <p className="text-muted-foreground text-sm">5 codes did not match. Try again at 14:12</p>
    </div>
    <Field className="items-center" disabled>
      <FieldLabel>Sign-in code</FieldLabel>
      <OTPField className="max-[22.5rem]:gap-1.5" length={places.length}>
        {places.map((place) => (
          <OTPFieldInput
            aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
            className="bg-muted max-[22.5rem]:size-7"
            key={place}
          />
        ))}
      </OTPField>
    </Field>
  </FramePanel>
);

export function OtpField21() {
  const [asked, setAsked] = useState(false);

  return (
    <Frame className="@container w-full max-w-md">
      <Locked />
      <FramePanel className="flex items-center gap-3 px-4 py-3 @max-sm:flex-wrap">
        <span aria-hidden="true" className="relative flex">
          <Avatar>
            <AvatarFallback className="bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
              ML
            </AvatarFallback>
          </Avatar>
          <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-success" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5">
            Michael Lever<span className="sr-only">, online</span>
          </p>
          <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
            {asked ? 'Asked just now, will open it soon' : 'Service desk, can open it now'}
          </p>
        </div>
        <Button
          className="min-w-34 @max-sm:w-full"
          onClick={() => setAsked(!asked)}
          variant="outline"
        >
          {asked ? 'Cancel request' : 'Ask service desk'}
        </Button>
      </FramePanel>
    </Frame>
  );
}
