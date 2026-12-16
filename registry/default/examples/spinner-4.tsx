'use client';

import { useEffect, useState } from 'react';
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
import { Loader, useLoaderVisible } from '@/registry/default/ui/loader';

const lines = [
  { name: 'Patch cable, 3 m', pieces: 120, price: 4 },
  { name: 'Fiber cable, 3 m', pieces: 60, price: 6 },
  { name: 'Power cable set', pieces: 8, price: 12.5 },
];
const answerTime = 2400;

const pieces = lines.reduce((sum, line) => sum + line.pieces, 0);
const total = lines.reduce((sum, line) => sum + line.pieces * line.price, 0);
const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// A press while the order is on its way changes nothing.
const steps = {
  draft: { note: `${pieces} pieces`, action: 'Send order', next: 'sending' },
  sending: { note: `${pieces} pieces`, action: 'Send order', next: 'sending' },
  sent: { note: 'Sent to Hartmann', action: 'Undo', next: 'draft' },
} as const;

type Step = keyof typeof steps;

const Veil = () => (
  <div className="absolute inset-0 z-1 grid place-items-center rounded-(--card-corner) bg-background/72 transition-opacity duration-200 motion-reduce:transition-none starting:opacity-0">
    <div className="flex flex-col items-center gap-0.5 rounded-xl border bg-popover px-4 py-5 text-sm shadow-lg/5">
      <Loader
        className="text-foreground **:data-[slot=loader-label]:font-semibold"
        label="Sending the order"
        showLabel
      />
      <p className="text-muted-foreground">It takes a few seconds</p>
    </div>
  </div>
);

const Lines = () => (
  <ul className="text-sm tabular-nums">
    {lines.map((line) => (
      <li className="flex h-10.5 items-center border-t first:border-t-0" key={line.name}>
        <span className="min-w-0 flex-1">{line.name}</span>
        <span className="w-10 text-end text-muted-foreground">
          {line.pieces}
          <span className="sr-only"> pieces</span>
        </span>
        <span className="w-18 text-end">{euros(line.pieces * line.price)}</span>
      </li>
    ))}
    <li className="flex h-10.5 items-center justify-between border-t font-semibold">
      <span>Total</span>
      <span>{euros(total)}</span>
    </li>
  </ul>
);

export function Spinner4() {
  const [step, setStep] = useState<Step>('draft');
  const { note, action, next } = steps[step];
  const veiled = useLoaderVisible(step === 'sending');

  useEffect(() => {
    if (step !== 'sending') return undefined;
    const answer = window.setTimeout(() => setStep('sent'), answerTime);
    return () => window.clearTimeout(answer);
  }, [step]);

  return (
    <Card className="isolate w-full max-w-82">
      <CardHeader className="in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-1">
        <CardTitle>PO-48214</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Hartmann</CardAction>
      </CardHeader>
      <CardPanel className="pb-3">
        <Lines />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{note}</CardDescription>
        <Button aria-disabled={step === 'sending'} onClick={() => setStep(next)} variant="outline">
          {action}
        </Button>
      </CardFooter>
      {veiled && <Veil />}
    </Card>
  );
}
