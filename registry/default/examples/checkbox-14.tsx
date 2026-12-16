'use client';

import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

const checks = [
  { id: 'boxes', name: 'I counted 14 boxes' },
  { id: 'serials', name: 'I checked the serials' },
  { id: 'slip', name: 'I have the slip' },
];

type Step = 'open' | 'missing' | 'booked';

const noteFor = (step: Step, left: number) => {
  if (step === 'booked') return 'Booked in, 14 boxes';
  if (left === 0) return 'All checks done';
  if (step === 'missing') return `Tick ${left} more to go on`;
  return `${left} ${left === 1 ? 'check' : 'checks'} left`;
};

type CheckRowProps = {
  name: string;
  ticked: boolean;
  missing: boolean;
  onTick: (ticked: boolean) => void;
};

const CheckRow = ({ name, ticked, missing, onTick }: CheckRowProps) => (
  <li className="border-t">
    <Label className="flex min-h-13.5 gap-3 px-5 py-3 text-base leading-5 active:bg-muted sm:text-base sm:leading-5">
      <Checkbox
        aria-describedby={missing ? 'checks-left' : undefined}
        aria-invalid={missing || undefined}
        checked={ticked}
        className="sm:size-4.5"
        onCheckedChange={onTick}
      />
      {name}
    </Label>
  </li>
);

export function Checkbox14() {
  const list = useRef<HTMLUListElement>(null);
  const [ticked, setTicked] = useState(['boxes', 'serials']);
  const [step, setStep] = useState<Step>('open');
  const left = checks.length - ticked.length;
  const red = step === 'missing' && left > 0;

  const tick = (id: string, on: boolean) => {
    setTicked(on ? [...ticked, id] : ticked.filter((other) => other !== id));
    if (step === 'booked') setStep('open');
  };
  const bookIn = () => {
    setStep(left > 0 ? 'missing' : 'booked');
    list.current?.querySelector<HTMLElement>('[role="checkbox"][aria-checked="false"]')?.focus();
  };

  return (
    <div className="w-full max-w-70 overflow-hidden rounded-[2rem] border bg-background pt-5">
      <div className="flex flex-col gap-0.5 px-5 pb-4">
        <p className="font-semibold text-lg leading-6">PO-48213</p>
        <p className="text-muted-foreground text-sm">Hartmann, Dublin dock</p>
      </div>
      <ul ref={list}>
        {checks.map(({ id, name }) => (
          <CheckRow
            key={id}
            missing={red && !ticked.includes(id)}
            name={name}
            onTick={(on) => tick(id, on)}
            ticked={ticked.includes(id)}
          />
        ))}
      </ul>
      <div className="flex flex-col gap-2.5 border-t p-4">
        <p
          aria-live="polite"
          className={`text-center text-sm tabular-nums ${red ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
          id="checks-left"
        >
          {noteFor(step, left)}
        </p>
        <Button
          className="h-11 rounded-2xl before:rounded-[calc(var(--radius-2xl)-1px)] sm:h-11"
          disabled={step === 'booked'}
          focusableWhenDisabled
          onClick={bookIn}
          size="xl"
        >
          Book in
        </Button>
      </div>
    </div>
  );
}
