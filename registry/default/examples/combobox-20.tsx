'use client';

import { useId, useRef, useState, useTransition } from 'react';
import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxStatus,
  useComboboxFilter,
} from '@/registry/default/ui/combobox';
import { Label } from '@/registry/default/ui/label';
import { Spinner } from '@/registry/default/ui/spinner';

type Person = { id: string; name: string; team: string };

const directory: Person[] = [
  { id: 'p1', name: 'Anthony Quane', team: 'Service desk' },
  { id: 'p2', name: 'Anton Klymko', team: 'Field engineers' },
  { id: 'p3', name: 'Fergal Coffey', team: 'Purchasing' },
  { id: 'p4', name: 'Michael Lever', team: 'Service desk' },
  { id: 'p5', name: 'Tim Collins', team: 'Field engineers' },
  { id: 'p6', name: 'Vasilii Boldurean', team: 'Site leads' },
];

// Stands in for a request to your server.
const searchPeople = async (query: string, matches: (text: string, query: string) => boolean) => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return directory.filter((person) => matches(person.name, query) || matches(person.team, query));
};

const describeSearch = (pending: boolean, query: string, found: number) => {
  if (pending) return 'Searching…';
  if (query === '') return 'Type a name or a team.';
  if (found === 0) return `No one matches “${query}”.`;
  return null;
};

export const Combobox20 = () => {
  const id = useId();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Person[]>([]);
  const [selected, setSelected] = useState<Person | null>(null);
  const [pending, startTransition] = useTransition();
  const request = useRef<AbortController | null>(null);
  const { contains } = useComboboxFilter();

  // Keep the chosen person in the list, so the field can show their name.
  const items =
    selected === null || results.some((person) => person.id === selected.id)
      ? results
      : [...results, selected];
  const status = describeSearch(pending, query.trim(), results.length);

  const search = (text: string) => {
    const controller = new AbortController();
    request.current?.abort();
    request.current = controller;
    startTransition(async () => {
      const found = await searchPeople(text, contains);
      if (controller.signal.aborted) return;
      startTransition(() => setResults(found));
    });
  };

  return (
    <Combobox
      filter={null}
      isItemEqualToValue={(item: Person, value: Person) => item.id === value.id}
      itemToStringLabel={(person: Person) => person.name}
      items={items}
      onInputValueChange={(text, { reason }) => {
        setQuery(text);
        if (text.trim() === '') return setResults([]);
        if (reason !== 'item-press') search(text.trim());
      }}
      onOpenChangeComplete={(open) => !open && selected !== null && setResults([selected])}
      onValueChange={(person: Person | null) => {
        setSelected(person);
        setQuery('');
      }}
      value={selected}
    >
      <div className="flex w-64 max-w-full flex-col items-start gap-2">
        <Label htmlFor={id}>Assign to</Label>
        <ComboboxInput id={id} placeholder="e.g. Tim Collins" />
      </div>
      <ComboboxPopup aria-busy={pending || undefined}>
        <ComboboxStatus className="flex items-center gap-2 text-muted-foreground">
          {status}
          {pending && <Spinner />}
        </ComboboxStatus>
        <ComboboxList>
          {(person: Person) => (
            <ComboboxItem key={person.id} value={person}>
              <span className="flex flex-col">
                {person.name}
                <span className="text-muted-foreground text-xs">{person.team}</span>
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
};
