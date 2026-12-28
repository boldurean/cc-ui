'use client';

import { CheckIcon, CopyIcon, MailIcon } from 'lucide-react';
import { useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const firstHalf = [1, 2, 3];
const secondHalf = [4, 5, 6];
const codeLength = firstHalf.length + secondHalf.length;

const sentCode = '482 913';
const rightCode = sentCode.replace(' ', '');

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy' };
const said = { copied: 'Code copied', failed: 'Code not copied', idle: '' };

const NewEmail = () => {
  const { copy, state } = useCopy();
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-popover p-3 shadow-black/5 shadow-lg">
      <MailIcon
        aria-hidden="true"
        className="ms-0.5 size-5 shrink-0 text-muted-foreground @max-2xs:hidden"
      />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">
          Your code is <span className="whitespace-nowrap tabular-nums">{sentCode}</span>
        </p>
        <p className="text-muted-foreground text-xs leading-4">New email, just now</p>
      </div>
      <Button
        className="min-w-24 sm:min-w-22"
        icon={
          state === 'copied' ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />
        }
        onClick={() => copy(sentCode)}
        size="sm"
        variant="outline"
      >
        {words[state]}
      </Button>
      <output className="sr-only">{said[state]}</output>
    </div>
  );
};

const Digits = ({ places }: { places: readonly number[] }) =>
  places.map((place) => (
    <OTPFieldInput
      aria-label={place === 1 ? undefined : `Digit ${place} of ${codeLength}`}
      className="max-[22.5rem]:size-7"
      key={place}
    />
  ));

export function OtpField19() {
  const [code, setCode] = useState('');
  const right = code === rightCode;
  const wrong = code.length === codeLength && !right;

  return (
    <div className="@container flex w-full max-w-md flex-col gap-8">
      <NewEmail />
      <Field invalid={wrong}>
        <FieldLabel>Sign-in code</FieldLabel>
        <OTPField
          className="max-[22.5rem]:gap-1.5"
          length={codeLength}
          onValueChange={setCode}
          value={code}
        >
          <Digits places={firstHalf} />
          <OTPFieldSeparator />
          <Digits places={secondHalf} />
        </OTPField>
        <div aria-live="polite" className="@max-2xs:min-h-8">
          {wrong ? (
            <FieldError match>That code didn’t work. Copy it from the email again</FieldError>
          ) : (
            <FieldDescription className={right ? 'text-success-foreground' : ''}>
              {right ? 'The code is right' : 'You can paste the code into any box'}
            </FieldDescription>
          )}
        </div>
      </Field>
    </div>
  );
}
