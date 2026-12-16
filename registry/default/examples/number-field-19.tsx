'use client';

import { type FormEvent, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const november = { day: '15 November', reading: 48_210 };
const october = { day: '15 October', reading: 47_180 };
const typed = 4921;

const inKwh = (reading: number) => `${reading.toLocaleString('en')} kWh`;

// A meter only counts up, so a lower number is a slip of the finger.
const problemOf = (reading: number | null) => {
  if (reading === null) return 'Type the number on the meter';
  if (reading < november.reading) return 'Less than in November. Is a digit missing?';
  return undefined;
};

const noteOn = (reading: number | null) =>
  reading === null || reading < november.reading
    ? `In November it was ${inKwh(november.reading)}`
    : `${inKwh(reading - november.reading)} since November`;

const EarlierReadings = () => (
  <dl className="text-sm tabular-nums">
    {[november, october].map(({ day, reading }) => (
      <div
        className="flex h-11 items-center justify-between gap-4 border-t px-4 first:border-t-0"
        key={day}
      >
        <dt className="font-medium">{day}</dt>
        <dd className="text-muted-foreground">{inKwh(reading)}</dd>
      </div>
    ))}
  </dl>
);

export function NumberField19() {
  const field = useRef<HTMLInputElement>(null);
  const [reading, setReading] = useState<number | null>(typed);
  const [problem, setProblem] = useState(problemOf(typed));
  const [saved, setSaved] = useState(false);

  // Typing takes the red away. Leaving the field or pressing Save checks again.
  const change = (next: number | null) => {
    setReading(next);
    setProblem(undefined);
    setSaved(false);
  };
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = problemOf(reading);
    setProblem(found);
    setSaved(found === undefined);
    if (found !== undefined) field.current?.focus();
  };

  return (
    <Form className="w-full max-w-82" onSubmit={save}>
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FrameTitle>Power meter</FrameTitle>
          <p className="text-muted-foreground text-sm">Hall 1</p>
        </FrameHeader>
        <FramePanel className="p-4">
          <Field invalid={problem !== undefined}>
            <FieldLabel>
              Today, 15 December <span className="sr-only">in kilowatt hours</span>
            </FieldLabel>
            <NumberField
              locale="en"
              min={0}
              onValueChange={change}
              onValueCommitted={(next) => setProblem(problemOf(next))}
              value={reading}
            >
              <NumberFieldGroup>
                <NumberFieldInput className="pe-1.5 text-end" ref={field} />
                <span
                  aria-hidden="true"
                  className="pointer-events-none self-center pe-3 text-muted-foreground"
                >
                  kWh
                </span>
              </NumberFieldGroup>
            </NumberField>
            <div aria-live="polite" className="min-h-4 tabular-nums @max-2xs:min-h-8">
              <FieldError errors={[problem]} />
              {problem === undefined && <FieldDescription>{noteOn(reading)}</FieldDescription>}
            </div>
          </Field>
        </FramePanel>
        <FramePanel className="p-0">
          <EarlierReadings />
        </FramePanel>
        <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {saved ? 'Saved' : 'Read every month'}
          </p>
          <Button disabled={saved} type="submit">
            Save
          </Button>
        </FrameFooter>
      </Frame>
    </Form>
  );
}
