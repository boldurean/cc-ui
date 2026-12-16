'use client';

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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

const serialLength = 12;

const servers = [
  { id: 'first', label: 'First serial number' },
  { id: 'second', label: 'Second serial number' },
] as const;

type ServerId = (typeof servers)[number]['id'];

const problemOf = (serial: string) => {
  const typed = serial.trim().length;
  if (typed === 0) return `Type the ${serialLength} characters on the sticker.`;
  return typed === serialLength ? null : `Needs ${serialLength} characters, you typed ${typed}.`;
};

const firstSerials: Record<ServerId, string> = { first: '7KQ2M4XPD', second: '' };
const firstErrors = { first: problemOf(firstSerials.first) ?? '' };

type SerialFieldProps = {
  name: ServerId;
  label: string;
  serial: string;
  onChange: (serial: string) => void;
};

const SerialField = ({ name, label, serial, onChange }: SerialFieldProps) => (
  <Field name={name} validate={(value) => problemOf(String(value))}>
    <FieldLabel>{label}</FieldLabel>
    <Input
      autoCapitalize="characters"
      autoComplete="off"
      autoCorrect="off"
      onValueChange={onChange}
      placeholder="e.g. 7KQ2M4XR81TB"
      required
      spellCheck={false}
      value={serial}
    />
    {/* The hint and the error share one line, so the card keeps its height. */}
    <div aria-live="polite" className="@max-2xs:min-h-8">
      <FieldDescription className="data-invalid:hidden">
        {serialLength} characters, on the sticker under the device
      </FieldDescription>
      <FieldError>{problemOf(serial)}</FieldError>
    </div>
  </Field>
);

export function Field21() {
  const [serials, setSerials] = useState(firstSerials);
  const ready = servers.filter(({ id }) => problemOf(serials[id]) === null).length;

  return (
    <Card
      className="@container w-full max-w-82"
      render={
        <Form
          errors={firstErrors}
          onSubmit={(event) => event.preventDefault()}
          validationMode="onBlur"
        />
      }
    >
      <CardHeader>
        <CardTitle>Register 2 servers</CardTitle>
        <CardDescription>Rack server, 1U · SR-110</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        {servers.map(({ id, label }) => (
          <SerialField
            key={id}
            label={label}
            name={id}
            onChange={(serial) => setSerials({ ...serials, [id]: serial })}
            serial={serials[id]}
          />
        ))}
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {ready} of {servers.length} ready
        </CardDescription>
        <Button type="submit">Register</Button>
      </CardFooter>
    </Card>
  );
}
