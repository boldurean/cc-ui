'use client';

import { type RefObject, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const firstHalf = [1, 2, 3, 4];
const secondHalf = [5, 6, 7, 8];
const codeLength = firstHalf.length + secondHalf.length;

const stickerCode = 'A7K2-9QMX';
const rightCode = stickerCode.replace('-', '');

const barWidths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1];
const bars = barWidths.map((width, place) => ({
  width,
  start: barWidths.slice(0, place).reduce((sum, before) => sum + before + 2, 0),
}));

const Sticker = () => (
  <div className="grid h-24 place-items-center rounded-lg bg-muted">
    <div className="flex flex-col items-center gap-1.5 rounded-md border bg-background px-4 pt-3 pb-2.5 shadow-xs/5">
      <svg aria-hidden="true" className="fill-current" height="28" viewBox="0 0 87 28" width="87">
        {bars.map(({ start, width }) => (
          <rect height="28" key={start} width={width} x={start} />
        ))}
      </svg>
      <p className="font-mono font-semibold text-[.8125rem] leading-4">{stickerCode}</p>
    </div>
  </div>
);

type CharactersProps = { places: readonly number[]; lastBox?: RefObject<HTMLInputElement | null> };

const Characters = ({ places, lastBox }: CharactersProps) =>
  places.map((place) => (
    <OTPFieldInput
      aria-label={place === 1 ? undefined : `Character ${place} of ${codeLength}`}
      className="uppercase @max-sm:size-7.5 @max-2xs:size-7"
      key={place}
      ref={place === codeLength ? lastBox : undefined}
    />
  ));

const problemWith = (code: string) =>
  code.length < codeLength
    ? 'Type all 8 characters from the sticker'
    : 'No laptop has this code. Check the sticker';

export function OtpField20() {
  const [code, setCode] = useState('A7K29Q');
  const [tried, setTried] = useState(false);
  const lastBox = useRef<HTMLInputElement>(null);
  const found = code === rightCode;
  const problem = tried && !found;

  const change = (next: string) => {
    setCode(next);
    setTried(false);
  };

  const goOn = () => {
    if (found) return;
    setTried(true);
    lastBox.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Which laptop is it?</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Sticker />
        <Field invalid={problem}>
          <FieldLabel>Asset code on the lid</FieldLabel>
          <OTPField
            autoComplete="off"
            className="@max-sm:gap-1 @max-2xs:gap-0.5"
            length={codeLength}
            normalizeValue={(value) => value.toUpperCase()}
            onValueChange={change}
            validationType="alphanumeric"
            value={code}
          >
            <Characters places={firstHalf} />
            <OTPFieldSeparator className="@max-sm:data-[orientation=horizontal]:w-2" />
            <Characters lastBox={lastBox} places={secondHalf} />
          </OTPField>
          <div aria-live="polite" className="@max-2xs:min-h-8">
            {problem ? (
              <FieldError match>{problemWith(code)}</FieldError>
            ) : (
              <FieldDescription>
                {found ? 'Laptop, 14 inch · LT-140' : 'Small letters turn into capitals'}
              </FieldDescription>
            )}
          </div>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription>Step 1 of 2</CardDescription>
        <Button onClick={goOn}>Next</Button>
      </CardFooter>
    </Card>
  );
}
