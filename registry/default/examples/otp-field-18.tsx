'use client';

import { CheckIcon, LaptopIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';
import { Spinner } from '@/registry/default/ui/spinner';

const places = [1, 2, 3, 4, 5, 6];
const checkMs = 2000;

// The first check runs until people press Cancel, so they get to see it. The next one ends.
type Check = 'first' | 'typing' | 'running' | 'right';

const stateLine = 'flex items-center gap-2 text-sm';

const StateLine = ({ check, missing }: { check: Check; missing: boolean }) => {
  if (check === 'right')
    return (
      <FieldDescription className={`${stateLine} text-success-foreground`}>
        <CheckIcon aria-hidden="true" className="size-4" />
        The code is right
      </FieldDescription>
    );
  if (check !== 'typing')
    return (
      <FieldDescription className={stateLine}>
        <Spinner aria-hidden="true" />
        Checking the code
      </FieldDescription>
    );
  if (missing)
    return (
      <FieldError className={stateLine} match>
        Type all 6 digits first
      </FieldError>
    );
  return <FieldDescription className={stateLine}>Type the 6 digits you see</FieldDescription>;
};

export function OtpField18() {
  const [code, setCode] = useState('730952');
  const [check, setCheck] = useState<Check>('first');
  const [tried, setTried] = useState(false);
  const lastBox = useRef<HTMLInputElement>(null);
  const checking = check === 'first' || check === 'running';
  const missing = tried && check === 'typing';

  useEffect(() => {
    if (check !== 'running') return undefined;
    const timer = window.setTimeout(() => setCheck('right'), checkMs);
    return () => window.clearTimeout(timer);
  }, [check]);

  const change = (next: string) => {
    setCode(next);
    setTried(false);
    setCheck(next.length === places.length ? 'running' : 'typing');
  };

  const add = () => {
    if (check === 'right') return;
    setTried(true);
    lastBox.current?.focus();
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted">
          <LaptopIcon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <CardTitle>Add this laptop</CardTitle>
          <CardDescription>Laptop, 14 inch · LT-140</CardDescription>
        </div>
      </CardHeader>
      <CardPanel>
        <Field className="items-center gap-3" invalid={missing}>
          <FieldLabel>Code on its screen</FieldLabel>
          <OTPField
            className={`max-[22.5rem]:gap-1.5 ${checking ? 'opacity-64' : ''}`}
            length={places.length}
            onValueChange={change}
            readOnly={checking}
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
            <StateLine check={check} missing={missing} />
          </div>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={() => change('')} variant="outline">
          Cancel
        </Button>
        <Button disabled={checking} onClick={add}>
          Add laptop
        </Button>
      </CardFooter>
    </Card>
  );
}
