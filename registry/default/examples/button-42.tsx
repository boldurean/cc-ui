'use client';

import { CheckIcon } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Form } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const savingMs = 1000;

type MarkProps = { mark: number | null; onChange: (mark: number | null) => void };

const MarkField = ({ mark, onChange }: MarkProps) => (
  <div className="flex items-center justify-between gap-3">
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">Patch cables</p>
      <p className="text-muted-foreground text-xs leading-4">340 in stock</p>
    </div>
    <NumberField
      className="w-32 shrink-0"
      locale="en"
      max={340}
      min={0}
      onValueChange={onChange}
      step={10}
      value={mark}
    >
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Ten patch cables less" />
        <NumberFieldInput aria-label="Alert mark for patch cables, in pieces" className="px-0" />
        <NumberFieldIncrement aria-label="Ten patch cables more" />
      </NumberFieldGroup>
    </NumberField>
  </div>
);

export function Button42() {
  const [mark, setMark] = useState<number | null>(120);
  const [saved, setSaved] = useState(100);
  const [sending, setSending] = useState<number | null>(null);
  const isSending = sending !== null;
  const isSaved = mark === saved;
  const isOff = isSaved || mark === null;

  useEffect(() => {
    if (sending === null) return undefined;
    const timer = window.setTimeout(() => {
      setSaved(sending);
      setSending(null);
    }, savingMs);
    return () => window.clearTimeout(timer);
  }, [sending]);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isOff || isSending) return;
    setSending(mark);
  };

  return (
    <Card className="w-full max-w-82" render={<Form onSubmit={save} />}>
      <CardHeader>
        <CardTitle>Alert mark</CardTitle>
        <CardDescription>You get an email when fewer are left</CardDescription>
      </CardHeader>
      <CardPanel>
        <MarkField mark={mark} onChange={setMark} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          Now at {saved}
        </CardDescription>
        <Button
          className="min-w-22 data-disabled:pointer-events-none"
          disabled={isOff}
          focusableWhenDisabled
          icon={isSaved ? <CheckIcon aria-hidden="true" /> : undefined}
          loading={isSending}
          type="submit"
        >
          {isSaved ? 'Saved' : 'Save'}
        </Button>
      </CardFooter>
    </Card>
  );
}
