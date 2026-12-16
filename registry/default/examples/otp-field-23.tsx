'use client';

import { LockOpenIcon } from 'lucide-react';
import { useState } from 'react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';

const places = [1, 2, 3, 4];

const lockers = [
  { id: '9', holder: 'Anton Klymko', code: '5207' },
  { id: '10', holder: 'Anton Klymko', code: '9314' },
  { id: '11', holder: 'Tim Collins', code: '6075' },
  { id: '12', holder: 'Tim Collins', code: '3862' },
  { id: '13', holder: 'Tim Collins', code: '1749' },
  { id: '14', holder: 'Anton Klymko', code: '8420' },
  { id: '15', holder: 'Anton Klymko', code: '2596' },
  { id: '16', holder: 'Tim Collins', code: '7183' },
];

type Locker = (typeof lockers)[number];

const lockerWith = (id: string) => lockers.find((locker) => locker.id === id);

const tile =
  'grid h-9 cursor-pointer place-items-center rounded-lg border bg-background text-muted-foreground text-sm tabular-nums outline-none transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-checked:border-primary data-checked:bg-primary/4 data-checked:font-semibold data-checked:text-primary sm:h-8 dark:data-checked:bg-primary/16 dark:data-checked:text-foreground';

const CodeNote = ({ locker, typed }: { locker: Locker; typed: string }) => {
  const { id, holder, code } = locker;
  if (typed === code)
    return (
      <FieldDescription className="flex items-center gap-1 text-success-foreground">
        <LockOpenIcon aria-hidden="true" className="size-3.5" />
        Locker {id} is open
      </FieldDescription>
    );
  if (typed.length === places.length)
    return (
      <FieldError match>
        No match. {holder} has {code}
      </FieldError>
    );
  return (
    <FieldDescription>
      {holder} has the code, {code}
    </FieldDescription>
  );
};

type LockerCodeProps = { locker: Locker; typed: string; onTyped: (typed: string) => void };

const LockerCode = ({ locker, typed, onTyped }: LockerCodeProps) => (
  <Field invalid={typed.length === places.length && typed !== locker.code}>
    <FieldLabel>One-time code for locker {locker.id}</FieldLabel>
    <OTPField
      autoComplete="off"
      length={places.length}
      onValueChange={onTyped}
      size="lg"
      value={typed}
    >
      {places.map((place) => (
        <OTPFieldInput
          aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
          key={place}
        />
      ))}
    </OTPField>
    <div aria-live="polite">
      <CodeNote locker={locker} typed={typed} />
    </div>
  </Field>
);

export function OtpField23() {
  const [picked, setPicked] = useState('12');
  const [typed, setTyped] = useState('38');
  const locker = lockerWith(picked);

  const pick = (id: string) => {
    setPicked(id);
    setTyped('');
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Parts lockers</FrameTitle>
        <p className="text-muted-foreground text-sm">Hall 1</p>
      </FrameHeader>
      <FramePanel className="p-3">
        <RadioGroupPrimitive
          aria-label="Locker"
          className="grid grid-cols-4 gap-1.5"
          onValueChange={(id) => pick(String(id))}
          value={picked}
        >
          {lockers.map(({ id }) => (
            <RadioPrimitive.Root aria-label={`Locker ${id}`} className={tile} key={id} value={id}>
              {id}
            </RadioPrimitive.Root>
          ))}
        </RadioGroupPrimitive>
      </FramePanel>
      <FramePanel className="p-4">
        {locker && <LockerCode locker={locker} onTyped={setTyped} typed={typed} />}
      </FramePanel>
    </Frame>
  );
}
