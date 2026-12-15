'use client';

import { ScanBarcodeIcon } from 'lucide-react';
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
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const firstHalf = [1, 2, 3, 4];
const secondHalf = [5, 6, 7, 8];
const codeLength = firstHalf.length + secondHalf.length;

const Characters = ({ places }: { places: readonly number[] }) =>
  places.map((place) => (
    <OTPFieldInput
      aria-label={`Character ${place} of ${codeLength}`}
      className="size-7.5 font-mono uppercase sm:size-7.5"
      key={place}
    />
  ));

export function OtpField13() {
  const [code, setCode] = useState('K7RD');
  const left = codeLength - code.length;

  return (
    <Card className="w-full max-w-88">
      <CardHeader className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted">
          <ScanBarcodeIcon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <CardTitle>Pair a scanner</CardTitle>
          <CardDescription>Type the code on its screen</CardDescription>
        </div>
      </CardHeader>
      <CardPanel>
        <OTPField
          aria-label="Code on the scanner"
          className="gap-1"
          length={codeLength}
          normalizeValue={(value) => value.toUpperCase()}
          onValueChange={setCode}
          validationType="alphanumeric"
          value={code}
        >
          <Characters places={firstHalf} />
          <OTPFieldSeparator className="data-[orientation=horizontal]:w-2" />
          <Characters places={secondHalf} />
        </OTPField>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {left === 0 ? 'Scanner 4, ready' : `${left} more to type`}
        </CardDescription>
        <Button disabled={left > 0}>Pair</Button>
      </CardFooter>
    </Card>
  );
}
