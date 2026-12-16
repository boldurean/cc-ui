'use client';

import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSeparator,
  ComboboxStatus,
} from '@/registry/default/ui/combobox';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';

const rows = ['A', 'B', 'C', 'D'];
const places = Array.from({ length: 8 }, (_, place) => place + 1);
const firstRacks = rows.flatMap((row) => places.map((place) => `${row}${place}`));

// One letter for the row and a number for the place in it.
const rackName = /^[A-Z]\d{1,2}$/;

const byName = (one: string, other: string) => one.localeCompare(other, 'en', { numeric: true });

const noteOf = (rack: string | null, racks: string[], added: string[]) => {
  if (rack === null) return 'A letter for the row, then the number';
  return added.includes(rack)
    ? `${rack} is new, Hall 2 has ${racks.length} racks now`
    : `${rack} is one of ${racks.length} racks in Hall 2`;
};

export function Combobox29() {
  const [added, setAdded] = useState<string[]>([]);
  const [rack, setRack] = useState<string | null>(null);
  const [text, setText] = useState('');
  const racks = [...firstRacks, ...added].toSorted(byName);

  const typed = text.trim().toUpperCase();
  const canAdd = rackName.test(typed) && !racks.some((name) => name.includes(typed));

  const pick = (next: string | null) => {
    setRack(next);
    if (next !== null && !racks.includes(next)) setAdded([...added, next]);
  };

  return (
    <Field className="w-full max-w-82">
      <div className="flex w-full items-baseline justify-between gap-3">
        <FieldLabel>Rack</FieldLabel>
        <span className="text-muted-foreground text-xs">Dublin, Hall 2</span>
      </div>
      <Combobox
        autoHighlight
        items={canAdd ? [typed] : racks}
        onInputValueChange={setText}
        onValueChange={pick}
        value={rack}
      >
        <ComboboxInput placeholder="e.g. C4" triggerProps={{ 'aria-label': 'Show all racks' }} />
        <ComboboxPopup>
          <ComboboxStatus className="py-3 text-center font-normal text-sm">
            {canAdd && 'No racks match'}
          </ComboboxStatus>
          {canAdd && <ComboboxSeparator className="my-0" />}
          <ComboboxEmpty>No racks match</ComboboxEmpty>
          <ComboboxList>
            {(name: string) => (
              <ComboboxItem key={name} value={name}>
                {canAdd ? (
                  <span className="flex items-center gap-2">
                    <PlusIcon aria-hidden="true" />
                    Add rack {name} to Hall 2
                  </span>
                ) : (
                  name
                )}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <FieldDescription aria-live="polite">{noteOf(rack, racks, added)}</FieldDescription>
    </Field>
  );
}
