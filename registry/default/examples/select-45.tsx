'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectEmpty,
  SelectFilter,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectSearch,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const halls = [
  {
    name: 'Hall 1',
    racks: [
      { id: 'A1', holds: 'Network' },
      { id: 'A2', holds: 'Storage' },
      { id: 'A4', holds: 'Servers' },
      { id: 'A7', holds: 'Storage' },
      { id: 'A8', holds: 'Firewall' },
      { id: 'B1', holds: 'Network' },
      { id: 'B2', holds: 'Servers' },
      { id: 'B4', holds: 'GPU servers' },
      { id: 'B7', holds: 'Servers' },
      { id: 'B8', holds: 'Backup' },
    ],
  },
  {
    name: 'Hall 2',
    racks: [
      { id: 'C1', holds: 'Network' },
      { id: 'C2', holds: 'Servers' },
      { id: 'C5', holds: 'Network' },
      { id: 'D1', holds: 'Firewall' },
      { id: 'D4', holds: 'Servers' },
      { id: 'D6', holds: 'Storage' },
    ],
  },
];

const rackIds = halls.flatMap(({ racks }) => racks.map(({ id }) => id));

const minutesPerRack = 10;

// In the order of the halls, not in the order people picked them.
const namesOf = (picked: string[]) =>
  picked.length === 0 ? 'Pick racks' : rackIds.filter((id) => picked.includes(id)).join(', ');

const planFor = (count: number) =>
  count === 0
    ? 'No racks picked yet'
    : `${count} ${count === 1 ? 'rack' : 'racks'}, about ${count * minutesPerRack} minutes`;

const Visit = ({ count = 0 }) => (
  <div className="flex items-center gap-3">
    <p className="flex size-10 shrink-0 flex-col items-center justify-center rounded-lg border bg-background">
      <span className="font-semibold text-sm tabular-nums leading-4">17</span>
      <span className="text-[.6875rem] text-muted-foreground leading-3.5">Dec</span>
    </p>
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">Visit to the server room</p>
      <p aria-live="polite" className="text-muted-foreground text-xs tabular-nums leading-4">
        {planFor(count)}
      </p>
    </div>
  </div>
);

const RackSearch = () => (
  <>
    <SelectSearch aria-label="Find a rack" placeholder="e.g. B4 or Storage" />
    <SelectEmpty>No racks match.</SelectEmpty>
  </>
);

export function Select45() {
  const [picked, setPicked] = useState(['A2', 'A7']);

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <Visit count={picked.length} />
      <Field>
        <FieldLabel>Racks to check</FieldLabel>
        <SelectFilter autoHighlight>
          <Select multiple onValueChange={setPicked} value={picked}>
            <SelectTrigger>
              <SelectValue>{namesOf}</SelectValue>
            </SelectTrigger>
            <SelectPopup search={<RackSearch />}>
              {halls.map(({ name, racks }) => (
                <SelectGroup key={name}>
                  <SelectGroupLabel>{name}</SelectGroupLabel>
                  {racks.map(({ id, holds }) => (
                    <SelectItem key={id} label={`${id} ${holds}`} value={id}>
                      <span className="flex items-center justify-between gap-4">
                        {id}
                        <span className="text-muted-foreground text-xs">{holds}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectPopup>
          </Select>
        </SelectFilter>
      </Field>
    </div>
  );
}
