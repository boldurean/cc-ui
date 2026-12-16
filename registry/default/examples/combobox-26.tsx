'use client';

import { ArrowRightIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Combobox,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

type Site = { name: string; room: number };
type Country = { value: string; items: Site[] };

const moving = 4;
const from = 'Dublin';

const countries: Country[] = [
  {
    value: 'Ireland',
    items: [
      { name: 'Cork', room: 9 },
      { name: 'Dublin', room: 0 },
    ],
  },
  {
    value: 'UK',
    items: [
      { name: 'Bristol', room: 6 },
      { name: 'Leeds', room: 12 },
    ],
  },
];

const noteOf = (site: Site | null) =>
  site === null
    ? 'Nothing moves until you pick a site'
    : `${site.name} has room for ${site.room - moving} more after that`;

const SiteItem = ({ site }: { site: Site }) => (
  <ComboboxItem disabled={site.name === from} value={site}>
    <span className="flex items-baseline justify-between gap-3">
      {site.name}
      <span className="shrink-0 text-muted-foreground text-xs">
        {site.name === from ? 'Here now' : `Room for ${site.room}`}
      </span>
    </span>
  </ComboboxItem>
);

type SiteFieldProps = { site: Site | null; onChange: (site: Site | null) => void };

const SiteField = ({ site, onChange }: SiteFieldProps) => (
  <Field className="min-w-0">
    <FieldLabel>To</FieldLabel>
    <Combobox
      autoHighlight
      itemToStringLabel={({ name }: Site) => name}
      items={countries}
      onValueChange={onChange}
      value={site}
    >
      <ComboboxInput placeholder="e.g. Leeds" triggerProps={{ 'aria-label': 'Show all sites' }} />
      <ComboboxPopup>
        <ComboboxEmpty>No sites match</ComboboxEmpty>
        <ComboboxList>
          {({ value, items }: Country) => (
            <ComboboxGroup items={items} key={value}>
              <ComboboxGroupLabel>{value}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(item: Site) => <SiteItem key={item.name} site={item} />}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  </Field>
);

export function Combobox26() {
  const [site, setSite] = useState<Site | null>(null);

  return (
    <div className="@container w-full max-w-md">
      <p className="font-semibold leading-5">Move {moving} laptops</p>
      <div className="mt-5 grid @sm:grid-cols-[9rem_1rem_1fr] gap-3">
        <Field>
          <FieldLabel>From</FieldLabel>
          <Input defaultValue={from} disabled />
        </Field>
        <ArrowRightIcon
          aria-hidden="true"
          className="mb-2 size-4 self-end text-muted-foreground @max-sm:hidden"
        />
        <SiteField onChange={setSite} site={site} />
      </div>
      <p aria-live="polite" className="mt-3 text-muted-foreground text-xs leading-4">
        {noteOf(site)}
      </p>
    </div>
  );
}
