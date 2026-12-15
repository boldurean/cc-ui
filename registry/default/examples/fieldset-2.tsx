'use client';

import { useId, useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const countries = ['Ireland', 'United Kingdom', 'Germany'];

// The first three signs of an Irish postcode say which city it is.
const cities: Record<string, string> = {
  D01: 'Dublin',
  D02: 'Dublin',
  D08: 'Dublin',
  H91: 'Galway',
  T12: 'Cork',
  T23: 'Cork',
  V94: 'Limerick',
};

const cityOf = (postcode: string): string | undefined =>
  cities[postcode.trim().slice(0, 3).toUpperCase()];

const hintFor = (postcode: string, city: string) => {
  const found = cityOf(postcode);
  if (found === undefined) return 'We don’t know this postcode, type the city';
  return found === city ? 'Filled in from the postcode' : `The postcode says ${found}`;
};

export function Fieldset2() {
  const noteId = useId();
  const [postcode, setPostcode] = useState('D02 AB12');
  const [city, setCity] = useState('Dublin');

  const changePostcode = (next: string) => {
    setPostcode(next);
    setCity(cityOf(next) ?? city);
  };

  return (
    <Fieldset
      aria-describedby={noteId}
      className="@container flex w-full min-w-0 max-w-md flex-col gap-5"
    >
      <div className="flex flex-col gap-0.5">
        <FieldsetLegend>Delivery address</FieldsetLegend>
        <p className="text-muted-foreground text-sm" id={noteId}>
          The field engineer sees it on the phone
        </p>
      </div>
      <Field>
        <FieldLabel>Street and number</FieldLabel>
        <Input autoComplete="off" defaultValue="12 Canal Road" />
      </Field>
      <div className="grid grid-cols-[8.75rem_minmax(0,1fr)] items-start gap-x-3 gap-y-5 @max-sm:grid-cols-1">
        <Field>
          <FieldLabel>Postcode</FieldLabel>
          <Input autoComplete="off" onValueChange={changePostcode} value={postcode} />
        </Field>
        <Field>
          <FieldLabel>City</FieldLabel>
          <Input autoComplete="off" onValueChange={setCity} value={city} />
          <FieldDescription aria-live="polite">{hintFor(postcode, city)}</FieldDescription>
        </Field>
      </div>
      <Field>
        <FieldLabel>Country</FieldLabel>
        <Select defaultValue="Ireland">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {countries.map((country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
    </Fieldset>
  );
}
