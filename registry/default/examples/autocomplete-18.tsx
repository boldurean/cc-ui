'use client';

import { CircleAlertIcon } from 'lucide-react';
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';

type Rack = { code: string; space: string };

const racks: Rack[] = [
  { code: 'D2', space: '14 units free' },
  { code: 'D4', space: '6 units free' },
  { code: 'D6', space: 'Empty' },
];

// While people type, the start of a code is fine. After they leave, only a whole code is.
const isWrong = (text: string, open: boolean) =>
  text !== '' && !racks.some(({ code }) => (open ? code.startsWith(text) : code === text));

const Problem = ({ message }: { message: string | null }) => (
  <>
    <AutocompleteStatus className="flex gap-2 py-2.5 font-normal text-destructive-foreground">
      {message !== null && (
        <>
          <CircleAlertIcon aria-hidden="true" className="size-4 shrink-0" />
          {message}
        </>
      )}
    </AutocompleteStatus>
    {message !== null && <AutocompleteSeparator className="my-0" />}
  </>
);

export function Autocomplete18() {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const rack = racks.find(({ code }) => code === text);
  const message = isWrong(text, open) ? `There is no rack ${text}. Pick one from the list` : null;

  return (
    <Field className="w-full max-w-82" invalid={message !== null}>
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
        <AutocompleteInput placeholder="D2" />
        <AutocompletePopup>
          <Problem message={message} />
          <AutocompleteList>
            {(item: Rack) => (
              <AutocompleteItem key={item.code} value={item}>
                <span className="w-10 shrink-0 font-medium">{item.code}</span>
                <span className="text-muted-foreground">{item.space}</span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompletePopup>
      </Autocomplete>
      <FieldError errors={[message]} />
      {message === null && (
        <FieldDescription aria-live="polite">
          {rack?.space ?? 'Only racks in this room'}
        </FieldDescription>
      )}
    </Field>
  );
}
