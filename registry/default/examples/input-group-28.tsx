'use client';

import { type FormEvent, useRef, useState } from 'react';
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const limit = 800;

const readWeight = (text: string) =>
  /^\d+([.,]\d+)?$/.test(text.trim()) ? Number(text.trim().replace(',', '.')) : null;

const kilos = (weight: number) => `${weight.toLocaleString('en')} kg`;

const leftOver = (weight: number | null) => {
  if (weight === null) return 'Type a weight';
  return weight > limit ? `${kilos(weight - limit)} too heavy` : `${kilos(limit - weight)} left`;
};

const WeightMeter = ({ weight, over }: { weight: number; over: boolean }) => (
  <Meter
    aria-label="Weight in the rack"
    className="mt-1.5"
    getAriaValueText={() => `${weight} of ${kilos(limit)}`}
    max={limit}
    value={Math.min(weight, limit)}
  >
    <MeterTrack className="rounded-full">
      <MeterIndicator className={over ? 'bg-destructive' : ''} />
    </MeterTrack>
  </Meter>
);

export function InputGroup28() {
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('420');
  const [asked, setAsked] = useState(false);
  const [saved, setSaved] = useState(false);
  const weight = readWeight(text);
  const over = weight !== null && weight > limit;
  const wrong = over || (asked && weight === null);

  const type = (next: string) => {
    setText(next);
    setAsked(false);
    setSaved(false);
  };
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fine = weight !== null && !over;
    setAsked(true);
    setSaved(fine);
    if (!fine) field.current?.focus();
  };

  return (
    <Card className="w-full max-w-82" render={<form noValidate onSubmit={save} />}>
      <CardHeader>
        <CardTitle>Rack A1</CardTitle>
        <CardDescription>Hall 1, Dublin</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field invalid={wrong}>
          <FieldLabel>Weight of all devices</FieldLabel>
          <InputGroup>
            <InputGroupInput
              autoComplete="off"
              inputMode="decimal"
              maxLength={6}
              onValueChange={type}
              ref={field}
              size="lg"
              value={text}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>kg</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <WeightMeter over={over} weight={weight ?? 0} />
          <div className="flex w-full justify-between gap-4 text-sm leading-5 tabular-nums">
            <div aria-live="polite" className="font-medium">
              {wrong ? (
                <FieldError className="text-sm" match>
                  {leftOver(weight)}
                </FieldError>
              ) : (
                <FieldDescription className="text-foreground text-sm">
                  {leftOver(weight)}
                </FieldDescription>
              )}
            </div>
            <p className="shrink-0 text-muted-foreground">Limit {kilos(limit)}</p>
          </div>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {saved ? `Saved, ${leftOver(weight)}` : '9 devices in the rack'}
        </CardDescription>
        <Button type="submit">Save</Button>
      </CardFooter>
    </Card>
  );
}
