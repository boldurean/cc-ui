'use client';

import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

const other = 'Something else';
const reasons = [
  'It does not start',
  'The battery runs out fast',
  'The screen is broken',
  other,
] as const;

type Step = 'picking' | 'reason' | 'words' | 'sent';

const checkOf = (picked: string[], words: string): Step => {
  if (picked.length === 0) return 'reason';
  return picked.includes(other) && words.trim() === '' ? 'words' : 'sent';
};

const countOf = (count: number) => {
  if (count === 0) return 'No reason yet';
  return count === 1 ? '1 reason' : `${count} reasons`;
};

const notes: Record<Step, (count: number) => string> = {
  picking: countOf,
  reason: () => 'Pick a reason first',
  words: () => 'Say what is wrong',
  sent: (count) => `${countOf(count)}, sent back`,
};

export function CheckboxGroup17() {
  const firstBox = useRef<HTMLElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [picked, setPicked] = useState<string[]>(['The battery runs out fast', other]);
  const [words, setWords] = useState('The lid does not close');
  const [step, setStep] = useState<Step>('picking');

  const send = () => {
    const next = checkOf(picked, words);
    setStep(next);
    if (next === 'reason') firstBox.current?.focus();
    if (next === 'words') field.current?.focus();
  };

  return (
    <Card className="w-full max-w-md" render={<Form onFormSubmit={send} />}>
      <CardHeader>
        <CardTitle id="wrong-title">What is wrong with LT-1911?</CardTitle>
        <CardDescription>Laptop, 14 inch</CardDescription>
      </CardHeader>
      <CardPanel>
        <CheckboxGroup
          aria-describedby="wrong-note"
          aria-labelledby="wrong-title"
          className="items-stretch gap-0"
          onValueChange={(next) => {
            setPicked(next);
            setStep('picking');
          }}
          value={picked}
        >
          {reasons.map((reason, place) => (
            <Label className="min-h-8 gap-2.5 font-normal" key={reason}>
              <Checkbox
                aria-invalid={step === 'reason' || undefined}
                ref={place === 0 ? firstBox : undefined}
                value={reason}
              />
              <span id={reason === other ? 'wrong-other' : undefined}>{reason}</span>
            </Label>
          ))}
        </CheckboxGroup>
        {/* The line stays when the field goes, so the card keeps its height. */}
        <div className="mt-1 h-9 ps-7 sm:h-8 sm:ps-6.5">
          {picked.includes(other) && (
            <Input
              aria-describedby="wrong-note"
              aria-invalid={step === 'words' || undefined}
              aria-labelledby="wrong-other"
              onChange={(event) => {
                setWords(event.target.value);
                setStep('picking');
              }}
              placeholder="e.g. The fan is loud"
              ref={field}
              value={words}
            />
          )}
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription
          aria-live="polite"
          className={
            step === 'reason' || step === 'words' ? 'text-destructive-foreground' : undefined
          }
          id="wrong-note"
        >
          {notes[step](picked.length)}
        </CardDescription>
        <Button type="submit">Send it back</Button>
      </CardFooter>
    </Card>
  );
}
