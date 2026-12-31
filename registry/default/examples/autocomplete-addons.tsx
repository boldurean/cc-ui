'use client';

import { SearchIcon } from 'lucide-react';
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldLabel } from '@/registry/default/ui/field';

const parts = ['Dock', 'Headset', 'Keyboard', 'Laptop', 'Monitor', 'Mouse'];

const PartPopup = () => (
  <AutocompletePopup>
    <AutocompleteEmpty>No parts match.</AutocompleteEmpty>
    <AutocompleteList>
      {(part: string) => (
        <AutocompleteItem key={part} value={part}>
          {part}
        </AutocompleteItem>
      )}
    </AutocompleteList>
  </AutocompletePopup>
);

export function AutocompleteAddons() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>Part that broke</FieldLabel>
        <Autocomplete defaultValue="Dock" items={parts}>
          <AutocompleteInput placeholder="e.g. Dock" showClear />
          <PartPopup />
        </Autocomplete>
      </Field>
      <Field>
        <FieldLabel>Part to send</FieldLabel>
        <Autocomplete items={parts}>
          <AutocompleteInput placeholder="e.g. Dock" showClear showTrigger />
          <PartPopup />
        </Autocomplete>
      </Field>
      <Field>
        <FieldLabel>Find a part</FieldLabel>
        <Autocomplete autoHighlight items={parts}>
          <AutocompleteInput placeholder="e.g. Dock" startAddon={<SearchIcon />} />
          <PartPopup />
        </Autocomplete>
      </Field>
    </div>
  );
}
