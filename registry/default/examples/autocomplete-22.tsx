'use client';

import { CornerDownLeftIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Kbd } from '@/registry/default/ui/kbd';

type Supplier = { name: string; sells: string };
type Suggestions = { value: string; items: Supplier[] };

const suppliers: Supplier[] = [
  { name: 'Hartmann', sells: 'Servers, racks, cables' },
  { name: 'Northlink', sells: 'Storage and docking stations' },
];

// How many letters to add, drop or swap until one word turns into the other.
const distance = (one: string, other: string) =>
  [...one]
    .reduce<number[]>(
      (above, letter, line) =>
        [...other].reduce<number[]>(
          (row, goal, place) => [
            ...row,
            Math.min(
              (above.at(place) ?? 0) + (letter === goal ? 0 : 1),
              (above.at(place + 1) ?? 0) + 1,
              (row.at(-1) ?? 0) + 1
            ),
          ],
          [line + 1]
        ),
      [...Array(other.length + 1).keys()]
    )
    .at(-1) ?? 0;

// One wrong letter in three is fine. People may still be typing, so the start of the name counts too.
const soundsLike = (name: string, typed: string) =>
  Math.min(distance(typed, name), distance(typed, name.slice(0, typed.length))) <=
  Math.floor(typed.length / 3);

const suggestionsFor = (text: string): Suggestions[] => {
  const typed = text.trim().toLowerCase();
  const exact = suppliers.filter(({ name }) => name.toLowerCase().includes(typed));
  if (exact.length > 0) return [{ value: 'Suppliers', items: exact }];
  const close = suppliers.filter(({ name }) => soundsLike(name.toLowerCase(), typed));
  return close.length > 0 ? [{ value: 'Did you mean this?', items: close }] : [];
};

const noteFor = (text: string) => {
  if (text.trim() === '') return 'A new supplier is fine too';
  const known = suppliers.find(({ name }) => name === text.trim());
  return known?.sells ?? 'A new supplier, not in the list yet';
};

// Bold up to the letter that went wrong.
const SameStart = ({ name, typed }: { name: string; typed: string }) => {
  const wrong = [...name.toLowerCase()].findIndex(
    (letter, place) => letter !== typed.toLowerCase().at(place)
  );
  const end = wrong === -1 ? name.length : wrong;
  return (
    <>
      <mark className="bg-transparent font-semibold text-inherit">{name.slice(0, end)}</mark>
      {name.slice(end)}
    </>
  );
};

const SupplierItem = ({ supplier, typed }: { supplier: Supplier; typed: string }) => (
  <AutocompleteItem className="group/item justify-between gap-3" value={supplier}>
    <span className="min-w-0">
      <span className="block leading-5">
        <SameStart name={supplier.name} typed={typed} />
      </span>
      <span className="block truncate text-muted-foreground text-xs leading-4">
        {supplier.sells}
      </span>
    </span>
    <Kbd
      aria-hidden="true"
      className="bg-foreground/8 opacity-0 group-data-highlighted/item:opacity-100 pointer-coarse:hidden"
    >
      <CornerDownLeftIcon />
    </Kbd>
  </AutocompleteItem>
);

export function Autocomplete22() {
  const [text, setText] = useState('Hartmen');
  const [open, setOpen] = useState(false);
  const suggestions = suggestionsFor(text);

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <p className="font-semibold leading-5">Ask for a price</p>
      <Field>
        <FieldLabel>Supplier</FieldLabel>
        <Autocomplete
          autoHighlight
          filter={null}
          items={suggestions}
          itemToStringValue={({ name }: Supplier) => name}
          onOpenChange={setOpen}
          onValueChange={setText}
          // A new name that looks like nobody else's gets no list at all.
          open={open && suggestions.length > 0}
          openOnInputClick
          value={text}
        >
          <AutocompleteInput placeholder="e.g. Northlink" />
          <AutocompletePopup>
            <AutocompleteList>
              {({ value, items }: Suggestions) => (
                <AutocompleteGroup items={items} key={value}>
                  <AutocompleteGroupLabel>{value}</AutocompleteGroupLabel>
                  <AutocompleteCollection>
                    {(supplier: Supplier) => (
                      <SupplierItem key={supplier.name} supplier={supplier} typed={text.trim()} />
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </Autocomplete>
        <FieldDescription aria-live="polite">{noteFor(text)}</FieldDescription>
      </Field>
    </div>
  );
}
