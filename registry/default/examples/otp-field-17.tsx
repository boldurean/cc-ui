'use client';

import { type RefObject, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const firstHalf = [1, 2, 3];
const secondHalf = [4, 5, 6];
const codeLength = firstHalf.length + secondHalf.length;

const facts = [
  { label: 'GPU server, 4U', value: 'SR-440' },
  { label: 'Supplier', value: 'Hartmann' },
  { label: 'Goes to', value: 'Dublin, Hall 2' },
];

const notes = {
  open: 'Fergal Coffey asks for it',
  approved: 'You approved it, Fergal Coffey can order',
  declined: 'You declined it, Fergal Coffey gets a message',
};

type Answer = keyof typeof notes;

const Order = () => (
  <div>
    <CardTitle>Approve PO-48213</CardTitle>
    <p className="mt-1 font-bold text-4xl tabular-nums">€38,000</p>
    <dl className="mt-4 flex flex-col gap-1.5 text-sm">
      {facts.map(({ label, value }) => (
        <div className="flex justify-between gap-4" key={label}>
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-right">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

type DigitsProps = { places: readonly number[]; lastBox?: RefObject<HTMLInputElement | null> };

const Digits = ({ places, lastBox }: DigitsProps) =>
  places.map((place) => (
    <OTPFieldInput
      aria-label={place === 1 ? undefined : `Digit ${place} of ${codeLength}`}
      className="max-[22.5rem]:size-7"
      key={place}
      ref={place === codeLength ? lastBox : undefined}
    />
  ));

export function OtpField17() {
  const [code, setCode] = useState('604187');
  const [answer, setAnswer] = useState<Answer>('open');
  const [tried, setTried] = useState(false);
  const lastBox = useRef<HTMLInputElement>(null);
  const missing = tried && code.length < codeLength;

  const approve = () => {
    setTried(true);
    if (code.length === codeLength) return setAnswer('approved');
    // The field moves the focus on to the first empty box.
    return lastBox.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-2xl">
      <CardPanel className="grid gap-5 @xl:grid-cols-[minmax(0,1fr)_18rem] @xl:gap-8">
        <Order />
        <Field
          className="justify-center border-t pt-5 @xl:border-s @xl:border-t-0 @xl:ps-8 @xl:pt-0"
          invalid={missing}
        >
          <FieldLabel>Code from your phone</FieldLabel>
          <OTPField
            className="max-[22.5rem]:gap-1"
            length={codeLength}
            onValueChange={setCode}
            readOnly={answer !== 'open'}
            value={code}
          >
            <Digits places={firstHalf} />
            <OTPFieldSeparator />
            <Digits lastBox={lastBox} places={secondHalf} />
          </OTPField>
          <div aria-live="polite">
            {missing ? (
              <FieldError match>Type all 6 digits from your phone</FieldError>
            ) : (
              <FieldDescription>Every order over €5,000 needs one</FieldDescription>
            )}
          </div>
        </Field>
      </CardPanel>
      <CardFooter className="@max-md:flex-wrap">
        <div className="flex min-w-0 flex-1 items-center gap-2 px-3 @max-md:basis-full @max-md:py-1">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
            <AvatarFallback className="bg-ember-400/12 text-[.5625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
              FC
            </AvatarFallback>
          </Avatar>
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {notes[answer]}
          </p>
        </div>
        {answer === 'open' ? (
          <>
            <Button
              className="@max-md:flex-1"
              onClick={() => setAnswer('declined')}
              variant="outline"
            >
              Decline
            </Button>
            <Button className="@max-md:flex-1" onClick={approve}>
              Approve
            </Button>
          </>
        ) : (
          <Button className="@max-md:flex-1" onClick={() => setAnswer('open')} variant="outline">
            Change answer
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
