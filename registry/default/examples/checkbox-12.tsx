'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';

const serials = [
  { place: 'On the box', serial: 'SN-5110-0932' },
  { place: 'On the laptop', serial: 'SN-5110-0932' },
];

const Person = () => (
  <div className="flex items-center gap-3">
    <Avatar aria-hidden="true">
      <AvatarFallback className="bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300">
        AK
      </AvatarFallback>
    </Avatar>
    <div className="flex flex-1 items-center justify-between gap-x-3 @max-2xs:flex-col @max-2xs:items-start">
      <div>
        <p className="font-medium text-sm leading-5">Anton Klymko</p>
        <p className="text-muted-foreground text-xs leading-4">Field engineer</p>
      </div>
      <p className="text-muted-foreground text-sm">Laptop, 14 inch</p>
    </div>
  </div>
);

const Serials = () => (
  <dl className="grid grid-cols-2 gap-2 @max-2xs:grid-cols-1">
    {serials.map(({ place, serial }) => (
      <div className="flex flex-col gap-1 rounded-lg bg-muted px-3 py-2.5" key={place}>
        <dt className="text-muted-foreground text-xs leading-4">{place}</dt>
        <dd className="font-medium text-sm leading-5 tabular-nums">{serial}</dd>
      </div>
    ))}
  </dl>
);

export function Checkbox12() {
  const [given, setGiven] = useState(false);

  return (
    <Card
      className="@container w-full max-w-md"
      render={<Form onFormSubmit={() => setGiven(!given)} />}
    >
      <CardHeader>
        <CardTitle>Hand over a laptop</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Person />
        <Serials />
        <Field className="gap-1" disabled={given} name="same">
          <FieldLabel className="gap-2.5">
            <Checkbox required value="yes" />
            Both serials are the same
          </FieldLabel>
          <div aria-live="polite" className="min-h-4 ps-7 leading-4 sm:ps-6.5">
            <FieldDescription className="data-invalid:hidden">
              {given ? 'Compared' : 'Compare them first'}
            </FieldDescription>
            <FieldError>Tick this to go on</FieldError>
          </div>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {given ? 'Anton has LT-1903' : 'LT-1903'}
        </CardDescription>
        <Button
          className="min-w-27 sm:min-w-24"
          type="submit"
          variant={given ? 'outline' : 'default'}
        >
          {given ? 'Undo' : 'Hand over'}
        </Button>
      </CardFooter>
    </Card>
  );
}
