'use client';

import { CheckIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];
const rightCode = '518206';
const hint = 'The app shows 518 206';

const problemWith = (code: string, tried: boolean) => {
  if (code === rightCode) return null;
  if (code.length === places.length) return `No match. ${hint}`;
  return tried ? `Type all 6 digits. ${hint}` : null;
};

const Result = ({ verified, problem }: { verified: boolean; problem: string | null }) => {
  if (problem !== null)
    return (
      <FieldError className="leading-5" match>
        {problem}
      </FieldError>
    );
  if (!verified) return <FieldDescription className="leading-5">{hint}</FieldDescription>;
  return (
    <FieldDescription className="flex items-center gap-2 font-medium text-sm text-success-foreground">
      <span className="grid size-5 place-items-center rounded-full bg-success/12">
        <CheckIcon aria-hidden="true" className="size-3" strokeWidth={3} />
      </span>
      Verified
    </FieldDescription>
  );
};

export function OtpField24() {
  const [code, setCode] = useState(rightCode);
  const [tried, setTried] = useState(false);
  const lastBox = useRef<HTMLInputElement>(null);
  const verified = code === rightCode;
  const problem = problemWith(code, tried);

  const change = (next: string) => {
    setCode(next);
    setTried(false);
  };

  const goOn = () => {
    if (verified) return;
    setTried(true);
    lastBox.current?.focus();
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Set up the code app</CardTitle>
        <CardDescription>Type the first code it shows</CardDescription>
        <CardAction className="text-muted-foreground text-sm tabular-nums">2 of 3</CardAction>
      </CardHeader>
      <CardPanel>
        <Field className="items-center gap-3" invalid={problem !== null}>
          <FieldLabel>Code in the app</FieldLabel>
          <OTPField
            className="max-[22.5rem]:gap-1.5"
            length={places.length}
            onValueChange={change}
            value={code}
          >
            {places.map((place) => (
              <OTPFieldInput
                aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
                className="max-[22.5rem]:size-7"
                key={place}
                ref={place === places.length ? lastBox : undefined}
              />
            ))}
          </OTPField>
          <div aria-live="polite">
            <Result problem={problem} verified={verified} />
          </div>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={goOn}>Continue</Button>
      </CardFooter>
    </Card>
  );
}
