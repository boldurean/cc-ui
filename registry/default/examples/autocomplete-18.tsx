'use client';

import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteSeparator,
  AutocompleteStatus,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';

type Rack = { code: string; space?: string };

const firstRacks: Rack[] = [
  { code: 'D2', space: '14 units free' },
  { code: 'D4', space: '6 units free' },
  { code: 'D6', space: 'Empty' },
];

const newNote = 'New code, it is added to the list';

const byCode = (one: Rack, other: Rack) => one.code.localeCompare(other.code);

const noteFor = (text: string, racks: Rack[]) => {
  const rack = racks.find(({ code }) => code === text);
  if (rack !== undefined) return rack.space ?? newNote;
  return racks.some(({ code }) => code.startsWith(text)) ? 'Racks in this room' : newNote;
};

const NewCode = ({ shown }: { shown: boolean }) => (
  <>
    {shown && <AutocompleteSeparator className="my-0" />}
    <AutocompleteStatus className="py-2.5 font-normal">{shown && newNote}</AutocompleteStatus>
  </>
);

export function Autocomplete18() {
  const [racks, setRacks] = useState(firstRacks);
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const note = noteFor(text, racks);

  const keepCode = () => {
    if (text === '' || racks.some(({ code }) => code === text)) return;
    setRacks([...racks, { code: text }].toSorted(byCode));
  };

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Rack</FieldLabel>
      <Autocomplete
        items={racks}
        itemToStringValue={({ code }: Rack) => code}
        mode="none"
        onOpenChange={setOpen}
        onValueChange={(next) => setText(next.trim().toUpperCase())}
        open={open}
        openOnInputClick
        value={text}
      >
        <AutocompleteInput onBlur={keepCode} placeholder="e.g. D2" />
        <AutocompletePopup>
          <AutocompleteList>
            {(item: Rack) => (
              <AutocompleteItem key={item.code} value={item}>
                <span className="w-10 shrink-0 font-medium">{item.code}</span>
                <span className="text-muted-foreground">{item.space ?? 'New'}</span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
          <NewCode shown={note === newNote} />
        </AutocompletePopup>
      </Autocomplete>
      <FieldDescription aria-live={open ? 'off' : 'polite'}>{note}</FieldDescription>
    </Field>
  );
}
