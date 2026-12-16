'use client';

import { SearchIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const places = {
  parts: {
    name: 'Parts',
    one: 'part',
    many: 'parts',
    rows: [
      { name: 'Rail kit, 1U', note: 'Hartmann', end: '€12.50' },
      { name: 'Rail kit, 2U', note: 'Hartmann', end: '€5' },
      { name: 'SSD, 960 GB', note: 'Northlink', end: '€50' },
    ],
  },
  orders: {
    name: 'Orders',
    one: 'order',
    many: 'orders',
    rows: [
      { name: 'PO-48213', note: 'Hartmann', end: '€1,140' },
      { name: 'PO-48212', note: 'Northlink', end: '€285' },
      { name: 'PO-48209', note: 'Hartmann', end: '€480' },
    ],
  },
  people: {
    name: 'People',
    one: 'person',
    many: 'people',
    rows: [
      { name: 'Tim Collins', note: 'Field engineer', end: 'Dublin' },
      { name: 'Michael Lever', note: 'Service desk', end: 'Dublin' },
      { name: 'Fergal Coffey', note: 'Purchasing', end: 'Cork' },
    ],
  },
};

type Place = keyof typeof places;
type Row = (typeof places)[Place]['rows'][number];

const placeItems = Object.entries(places).map(([value, { name }]) => ({ value, label: name }));

const has = (query: string) => (row: Row) =>
  Object.values(row).some((text) => text.toLowerCase().includes(query.toLowerCase()));

const PlaceSelect = ({ place, onPick }: { place: Place; onPick: (place: Place) => void }) => (
  <Select items={placeItems} onValueChange={(value) => onPick(value as Place)} value={place}>
    <SelectTrigger aria-label="Where to search" className="w-28 min-w-0 shrink-0">
      <SelectValue />
    </SelectTrigger>
    <SelectPopup>
      {placeItems.map(({ value, label }) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const ResultList = ({ rows }: { rows: Row[] }) => (
  <ul>
    {rows.map(({ name, note, end }) => (
      <li className="flex items-center gap-4 border-t px-4 py-3 first:border-t-0" key={name}>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{note}</p>
        </div>
        <p className="text-muted-foreground text-sm tabular-nums">{end}</p>
      </li>
    ))}
  </ul>
);

const NothingFound = () => (
  <p className="m-auto px-4 text-center text-muted-foreground text-sm">
    Nothing here, try another place
  </p>
);

export function Group19() {
  const [place, setPlace] = useState<Place>('orders');
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');

  const { one, many, rows } = places[place];
  const found = rows.filter(has(query));
  const count = `${found.length} ${found.length === 1 ? one : many}`;

  const search = (event: FormEvent) => {
    event.preventDefault();
    setQuery(text.trim());
  };

  return (
    <Frame className="w-full max-w-md">
      <form className="p-1 pb-2" onSubmit={search}>
        <Group aria-label="Search" className="w-full">
          <PlaceSelect onPick={setPlace} place={place} />
          <GroupSeparator />
          <Input
            aria-label="Words to search for"
            autoComplete="off"
            className="min-w-0 flex-1"
            onValueChange={setText}
            placeholder={`Search ${many}`}
            type="search"
            value={text}
          />
          <GroupSeparator />
          <Button aria-label="Search" size="icon" type="submit" variant="outline">
            <SearchIcon aria-hidden="true" />
          </Button>
        </Group>
      </form>
      <FramePanel className="flex min-h-46 flex-col overflow-hidden p-0">
        {found.length > 0 ? <ResultList rows={found} /> : <NothingFound />}
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="truncate text-muted-foreground text-sm">
          {query === '' ? count : `${count} with “${query}”`}
        </p>
      </FrameFooter>
    </Frame>
  );
}
