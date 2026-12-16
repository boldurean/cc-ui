'use client';

import { useEffect, useState } from 'react';
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteSeparator,
  AutocompleteStatus,
  useAutocompleteFilteredItems,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Spinner } from '@/registry/default/ui/spinner';

type Supplier = { name: string; sells: string };

const suppliers: Supplier[] = [
  { name: 'Hartmann', sells: 'Servers and cables' },
  { name: 'Hartmann Service', sells: 'Repairs' },
  { name: 'Northlink', sells: 'Storage and docks' },
];

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-inherit">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

const Found = ({ looking }: { looking: boolean }) => {
  const { length } = useAutocompleteFilteredItems<Supplier>();
  return (
    <>
      {length > 0 && <AutocompleteSeparator className="my-0" />}
      <AutocompleteStatus className="flex items-center gap-2 py-2.5 font-normal">
        {looking && <Spinner aria-hidden="true" />}
        {`${length === 0 ? 'None' : length} found, ${looking ? 'still looking in old orders' : 'old orders checked too'}`}
      </AutocompleteStatus>
    </>
  );
};

export function Autocomplete17() {
  const [text, setText] = useState('');
  const [searched, setSearched] = useState('');
  const supplier = suppliers.find(({ name }) => name === text);
  const looking = supplier === undefined && searched !== text;

  // Stands in for a slow search. Every new letter starts it again.
  useEffect(() => {
    const id = window.setTimeout(() => setSearched(text), 2000);
    return () => window.clearTimeout(id);
  }, [text]);

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Supplier</FieldLabel>
      <Autocomplete
        autoHighlight
        items={suppliers}
        itemToStringValue={({ name }: Supplier) => name}
        onValueChange={setText}
        value={text}
      >
        <AutocompleteInput placeholder="e.g. Northlink" />
        <AutocompletePopup>
          <AutocompleteList>
            {(item: Supplier) => (
              <AutocompleteItem className="justify-between gap-3" key={item.name} value={item}>
                <span className="min-w-0 truncate">
                  <Match query={text.trim()} text={item.name} />
                </span>
                <span className="shrink-0 text-muted-foreground">{item.sells}</span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
          <Found looking={looking} />
        </AutocompletePopup>
      </Autocomplete>
      <FieldDescription aria-live="polite">
        {supplier?.sells ?? 'New names are fine too'}
      </FieldDescription>
    </Field>
  );
}
