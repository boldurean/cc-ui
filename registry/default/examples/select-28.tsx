'use client';

import { Fragment } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

type Zone = { city: string; now: string };

const dublin: Zone = { city: 'Dublin, London', now: '10:20' };

const places = [
  {
    name: 'Europe',
    note: 'Time now',
    zones: [dublin, { city: 'Berlin', now: '11:20' }, { city: 'Athens', now: '12:20' }],
  },
  {
    name: 'America',
    note: '',
    zones: [
      { city: 'New York', now: '5:20' },
      { city: 'Chicago', now: '4:20' },
    ],
  },
];

const ZoneLine = ({ city, now }: Zone) => (
  <span className="flex items-center justify-between gap-3">
    <span className="truncate">{city}</span>
    <span className="shrink-0 text-muted-foreground tabular-nums">{now}</span>
  </span>
);

export function Select28() {
  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Time zone</FieldLabel>
      <Select defaultValue={dublin} itemToStringLabel={({ city }) => city}>
        <SelectTrigger>
          <SelectValue>{(zone: Zone) => <ZoneLine {...zone} />}</SelectValue>
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {places.map(({ name, note, zones }) => (
            <Fragment key={name}>
              <SelectSeparator className="first:hidden" />
              <SelectGroup>
                <SelectGroupLabel>
                  <span className="flex justify-between gap-3 pe-2">
                    {name}
                    <span aria-hidden="true">{note}</span>
                  </span>
                </SelectGroupLabel>
                {zones.map((zone) => (
                  <SelectItem key={zone.city} value={zone}>
                    <ZoneLine {...zone} />
                  </SelectItem>
                ))}
              </SelectGroup>
            </Fragment>
          ))}
        </SelectPopup>
      </Select>
    </Field>
  );
}
