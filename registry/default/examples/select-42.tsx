'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectEmpty,
  SelectFilter,
  SelectItem,
  SelectPopup,
  SelectSearch,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const countries = [
  { value: 'austria', label: 'Austria', days: 4, customs: 'no' },
  { value: 'belgium', label: 'Belgium', days: 3, customs: 'no' },
  { value: 'denmark', label: 'Denmark', days: 4, customs: 'no' },
  { value: 'finland', label: 'Finland', days: 5, customs: 'no' },
  { value: 'france', label: 'France', days: 3, customs: 'no' },
  { value: 'germany', label: 'Germany', days: 3, customs: 'no' },
  { value: 'ireland', label: 'Ireland', days: 1, customs: 'no' },
  { value: 'italy', label: 'Italy', days: 4, customs: 'no' },
  { value: 'netherlands', label: 'Netherlands', days: 3, customs: 'no' },
  { value: 'norway', label: 'Norway', days: 6, customs: 'needs' },
  { value: 'poland', label: 'Poland', days: 4, customs: 'no' },
  { value: 'portugal', label: 'Portugal', days: 4, customs: 'no' },
  { value: 'spain', label: 'Spain', days: 4, customs: 'no' },
  { value: 'sweden', label: 'Sweden', days: 5, customs: 'no' },
  { value: 'switzerland', label: 'Switzerland', days: 5, customs: 'needs' },
  { value: 'united-kingdom', label: 'United Kingdom', days: 2, customs: 'needs' },
];

type Country = (typeof countries)[number];

const wayTo = ({ days, customs }: Country) =>
  `${days} ${days === 1 ? 'day' : 'days'} from Dublin, ${customs} customs papers`;

export function Select42() {
  const [country, setCountry] = useState('germany');
  const picked = countries.find(({ value }) => value === country);

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Country of delivery</FieldLabel>
      <SelectFilter autoHighlight>
        <Select
          items={countries}
          onValueChange={(next) => setCountry(next ?? country)}
          value={country}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup
            search={
              <>
                <SelectSearch aria-label="Find a country" placeholder="e.g. Poland" />
                <SelectEmpty>No countries match.</SelectEmpty>
              </>
            }
          >
            {countries.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </SelectFilter>
      <FieldDescription aria-live="polite">{picked && wayTo(picked)}</FieldDescription>
    </Field>
  );
}
